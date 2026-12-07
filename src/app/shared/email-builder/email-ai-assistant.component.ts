import { CrmFieldErrorDirective } from '../forms/crm-field-error.directive';
import { CRM_SUPPORT_CONTEXT } from "../../core/auth/crm-support-context";
import { EmailPersonalizeField, readPersonalizeFields, activePersonalizeFields, personalizeValues, personalizeError } from "./email-content-dictionary";
import { EmailPreviewPipe } from "../ui/email-preview.pipe";
import {
  ChangeDetectorRef,
  Component,
  DestroyRef,
  EventEmitter,
  Input,
  OnInit,
  Output,
  inject,
  effect,
} from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { NgTemplateOutlet } from "@angular/common";
import { DialogModule } from "@syncfusion/ej2-angular-popups";
import { FormsModule } from "@angular/forms";
import { ButtonModule } from "@syncfusion/ej2-angular-buttons";
import { TextBoxModule } from "@syncfusion/ej2-angular-inputs";
import { DropDownListModule } from "@syncfusion/ej2-angular-dropdowns";
import { Subscription, defer, finalize, take } from "rxjs";
import { ApiResponseError, structuredApiRejection } from "../../core/api/api-response";
import {
  AuthSessionService,
  organizationIdFor,
} from "../../core/auth/auth-session.service";
import { appEnvironment, emailBuilderEnabledForOrganization } from "../../core/config/app-environment";
import {
  CrmService,
  arrayFromApi,
  objectFromApi,
  crmId,
} from "../../features/crm/crm.service";
import { sanitizeTemplateBody } from "../../features/crm/crm-template-body";
import {
  allEmailBlocks,
  inheritEmailBranding,
  EmailDocument,
  EmailResourceOption,
  validateEmail,
} from "./email-document";
import { EmailResourceCatalogService } from "./email-resource-catalog.service";
import {
  EmailAiProposal,
  EmailAiProposalService,
} from "./email-ai-proposal.service";

export interface EmailProposalApplication {
  base: string;
  blockId: string;
  proposal: EmailAiProposal;
  baseSubject?: string;
  subject?: string;
}
export const EMAIL_GOALS = [
  {
    id: "event",
    description: "Encourage registration and attendance.",
    title: "Invite to an Event",
    icon: "calendar-event",
    purpose:
      "Invite supporters to an upcoming event and encourage registration.",
    kind: "event",
  },
  {
    id: "donate",
    description: "Drive support for a campaign or general fund.",
    title: "Request Donations",
    icon: "heart",
    purpose: "Invite supporters to contribute to our fundraising work.",
    kind: "campaign",
  },
  {
    id: "update",
    description: "Keep supporters informed about progress or news.",
    title: "Share an Update",
    icon: "megaphone",
    purpose: "Share an organizational update with supporters.",
    kind: "",
  },
  {
    id: "thanks",
    description: "Show appreciation for their generosity and involvement.",
    title: "Thank Supporters",
    icon: "hand-thumbs-up",
    purpose:
      "Thank supporters warmly without inventing individual donation history.",
    kind: "",
  },
  {
    id: "welcome",
    description: "Introduce your mission and ways to get involved.",
    title: "Welcome New Supporters",
    icon: "people",
    purpose: "Welcome new supporters and introduce our organization.",
    kind: "",
  },
  {
    id: "other",
    description: "Describe your goal and we’ll create a custom draft.",
    title: "Something Else",
    icon: "stars",
    purpose: "",
    kind: "",
  },
] as const;

@Component({
  host: { 'data-crm-error-scope': '' },
  selector: "app-email-ai-assistant",
  imports: [CrmFieldErrorDirective,
    EmailPreviewPipe,
    NgTemplateOutlet,
    DialogModule,
    FormsModule,
    ButtonModule,
    TextBoxModule,
    DropDownListModule,
  ],
  templateUrl: "./email-ai-assistant.component.html",
  styleUrl: "./email-ai-assistant.component.css",
})
export class EmailAiAssistantComponent implements OnInit {
  @Input({ required: true }) document!: EmailDocument;
  @Input() guidedCreation = false;
  @Input() openEditorOnGenerate = false;
  @Input() blockId = "";
  @Input() selectedText = "";
  @Input() subject = "";
  @Input() hideTopBanner = false;
  @Output() applyProposal = new EventEmitter<EmailProposalApplication>();
  @Output() closed = new EventEmitter<void>();
  private readonly changes = inject(ChangeDetectorRef);
  private readonly support = inject(CRM_SUPPORT_CONTEXT, { optional: true });
  private readonly sessions = inject(AuthSessionService);
  private readonly service = inject(EmailAiProposalService);
  private readonly catalog = inject(EmailResourceCatalogService);
  private readonly crm = inject(CrmService);
  private readonly destroy = inject(DestroyRef);
  private request?: Subscription;
  private resourceRequest?: Subscription;
  private previewRequest?: Subscription;
  private contextRequest?: Subscription;
  private base = "";
  private baseSubject = "";
  private actor = "";
  private organization = "";
  private target = "";
  constructor() {
    this.destroy.onDestroy(() => {
      this.requestVersion++;
      this.request?.unsubscribe();
      this.busy = false;
    });
    effect(() => {
      const session = this.sessions.session();
      if (
        this.actor &&
        (!session ||
          session.accountId !== this.actor ||
          (this.support ? this.support.organizationId : organizationIdFor(session)) !== this.organization)
      )
        this.close();
    });
  }
  private pendingTarget = "";
  private pendingMode = "";
  private lastRequest: {
    mode: string;
    text: string;
    instruction: string;
    refining: boolean;
  } | null = null;
  get canRetry(): boolean {
    return !!this.lastRequest;
  }
  retry(): void {
    const request = this.lastRequest;
    if (request)
      this.send(
        request.mode,
        request.text,
        request.instruction,
        request.refining,
      );
  }
  readonly goals = EMAIL_GOALS;
  readonly steps = ["goal", "details", "review"] as const;
  readonly stepLabels = ["Choose Goal", "Personalize", "Review & Apply"];
  objective = "";
  detail = "";
  discardRequested = false;
  completedGoal = false;
  private requestVersion = 0;
  organizationFacts: { label: string; value: string }[] = [];
  contextError = "";
  suggestions: Record<string, string> = {};
  resourceFacts: { label: string; value: string }[] = [];
  resourceContextError = "";
  loadingContext = false;
  get canContinue(): boolean {
    return (
      !!this.objective.trim() ||
      (!!this.goal && (this.goal !== "other" || !!this.topic.trim()))
    );
  }
  get detailLabel(): string {
    return (
      (
        {
          donate: "Fundraising objective",
          event: "Event highlights or attendance details",
          update: "Key update or milestone",
          thanks: "Reason for appreciation",
          welcome: "Key programs or initiatives",
          other: "Additional context",
        } as Record<string, string>
      )[this.goal] || "Additional context"
    );
  }
  get contextSummary(): { label: string; value: string }[] {
    const selected = this.resources.find((item) => item.id === this.resourceId);
    return [
      ...this.organizationFacts,
      ...this.resourceFacts,
      ...(selected
        ? [{ label: "Selected " + this.resourceKind, value: selected.name }]
        : []),
      ...(this.resourceKind === "general-fund"
        ? [{ label: "Fund", value: "General Fund" }]
        : []),
      {
        label: "Audience",
        value:
          this.audiences.find((item) => item.id === this.audienceId)?.name ||
          "All supporters",
      },
    ];
  }
  selectResource(id: string | null): void {
    this.contextRequest?.unsubscribe();
    this.resourceId = id || "";
    this.resourceFacts = [];
    this.resourceContextError = "";
    this.loadingContext = false;
    if (
      !this.resourceId ||
      !this.resources.some((item) => item.id === this.resourceId)
    )
      return;
    this.loadingContext = true;
    const selectedId = this.resourceId;
    this.contextRequest = this.catalog
      .resourceFacts(this.organization, this.resourceKind, selectedId)
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe({
        next: (facts) => {
          if (!this.sameActor() || this.resourceId !== selectedId) return;
          this.resourceFacts = facts;
          this.loadingContext = false;
          this.changes.markForCheck();
        },
        error: () => {
          if (!this.sameActor() || this.resourceId !== selectedId) return;
          this.loadingContext = false;
          this.resourceContextError =
            "Details could not be displayed. Generation will verify the selected record again.";
          this.changes.markForCheck();
        },
      });
  }
  setMode(mode: string): void {
    if (this.busy || this.proposal || this.revision) return;
    this.mode = mode === "Improve" ? "Improve" : "Create";
    this.refinementScope = "email";
    this.error = "";
  }
  navigate(step: typeof this.step): void {
    if (this.busy || this.revision) return;
    if (
      step === "goal" ||
      (step === "details" && this.completedGoal) ||
      (step === "review" && this.proposal)
    )
      this.step = step;
  }
  cancelGeneration(): void {
    this.requestVersion++;
    this.request?.unsubscribe();
    this.busy = false;
    this.error = "Stopped waiting. AI may still finish in the background, but its result will not be applied.";
    this.changes.markForCheck();
  }
  requestClose(): void {
    if (this.busy) return;
    if (
      this.objective.trim() ||
      this.goal ||
      this.instruction.trim() ||
      this.proposal ||
      this.revision ||
      this.busy
    ) {
      this.discardRequested = true;
    } else this.close();
  }
  beforeClose(event: { cancel?: boolean }): void {
    event.cancel = true;
    this.requestClose();
  }
  regenerate(): void {
    this.refinementScope = "email";
    this.refine(
      "Create another version of this email copy, preserving all facts, links, personalization tokens and its purpose.",
    );
  }

  readonly styles = [
    "Warm & Personal",
    "Professional",
    "Inspiring",
    "Urgent",
    "Friendly & Conversational",
  ];
  readonly reviewTabs = ["Subject", "Email Content", "Preview"] as const;
  readonly channels = [
    { id: "", name: "No channel" },
    { id: "event", name: "Event" },
    { id: "campaign", name: "Campaign" },
    { id: "general-fund", name: "General Fund" },
    { id: "raffle", name: "Raffle" },
    { id: "auction", name: "Auction" },
    { id: "store", name: "Store" },
    { id: "class", name: "Class or Workshop" },
  ];
  mode: "Create" | "Improve" = "Create";
  step: "goal" | "details" | "review" = "goal";
  reviewTab: (typeof this.reviewTabs)[number] = "Email Content";
  moreOptions = false;
  emailLength = "Standard";
  emphasis = "";
  ctaPreference = "";
  readonly lengths = ["Short", "Standard", "Detailed"];
  mobilePreview = false;
  goal = "";
  purpose = "";
  topic = "";
  tone = "Warm & Personal";
  resourceKind = "";
  resourceId = "";
  audienceId = "";
  instruction = "";
  selectedReviewBlock = "";
  improveSubject = false;
  refinementScope = "email";
  readonly refinementScopes = [
    { id: "selection", name: "Selected block" },
    { id: "email", name: "Whole email" },
  ];
  resources: EmailResourceOption[] = [];
  audiences: { id: string; name: string }[] = [
    { id: "", name: "Supporters and community members" },
  ];
  loadingResources = false;
  resourceError = "";
  audienceError = "";
  busy = false;
  previewBusy = false;
  error = "";
  previewError = "";
  previewHtml = "";
  proposal: EmailAiProposal | null = null;
  revision: EmailAiProposal | null = null;
  private revisions: EmailAiProposal[] = [];
  contentFields: EmailPersonalizeField[] = [];
  contentValues: Record<string, string> = {};
  contentDictionaryLoading = false;
  contentDictionaryError = "";
  get activeContentFields(): EmailPersonalizeField[] {
    return activePersonalizeFields(this.contentFields, this.goal);
  }
  loadContentDictionary(): void {
    this.contentDictionaryLoading = true;
    this.contentDictionaryError = "";
    this.crm.getTokenGlossary(this.organization)
      .pipe(take(1), takeUntilDestroyed(this.destroy))
      .subscribe({
        next: response => {
          if (!this.sameActor()) return;
          try {
            this.contentFields = readPersonalizeFields(arrayFromApi<Record<string, unknown>>(response, "tokens"));
            for (const field of this.contentFields) this.contentValues[field.token] ??= field.defaultValue;
          } catch {
            this.contentDictionaryError = "Content fields could not be loaded. Reload the assistant before generating.";
          }
          this.contentDictionaryLoading = false;
          this.changes.markForCheck();
        },
        error: () => {
          if (!this.sameActor()) return;
          this.contentDictionaryLoading = false;
          this.contentDictionaryError = "Content fields could not be loaded. Reload the assistant before generating.";
          this.changes.markForCheck();
        },
      });
  }
  ngOnInit(): void {
    const session = this.sessions.session();
    if (!session) return;
    this.organization = (this.support ? this.support.organizationId : organizationIdFor(session));
    this.actor = session.accountId;
    this.loadContentDictionary();
    if (this.support?.sharedTemplates) return;
    this.catalog
      .goalSuggestions(this.organization)
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe({
        next: (suggestions) => {
          if (this.sameActor()) {
            this.suggestions = suggestions;
            this.changes.markForCheck();
          }
        },
        error: () => {
          /* Suggestions are optional; all goals remain available. */
        },
      });
    this.catalog
      .organizationFacts(this.organization)
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe({
        next: (facts) => {
          if (this.sameActor()) {
            this.organizationFacts = facts;
            this.changes.markForCheck();
          }
        },
        error: () => {
          if (this.sameActor()) {
            this.contextError =
              "Organization details could not be displayed. You can still generate using the saved organization profile.";
            this.changes.markForCheck();
          }
        },
      });
    this.crm
      .getGroups(this.organization)
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe({
        next: (response) => {
          if (!this.sameActor()) return;
          this.audiences = [
            this.audiences[0],
            ...arrayFromApi<Record<string, unknown>>(
              response,
              "contactgroups",
              "contact_groups",
              "groups",
            )
              .map((row) => ({
                id: crmId(row, "contact_group_id", "id"),
                name: String(row["name"] || ""),
              }))
              .filter((row) => row.id && row.name),
          ];
          this.changes.markForCheck();
        },
        error: () => {
          this.audienceError =
            "Audience groups could not be loaded. You can continue with a general audience.";
          this.changes.markForCheck();
        },
      });
  }
  private sameActor(): boolean {
    const session = this.sessions.session();
    return (
      !!session &&
      session.accountId === this.actor &&
      (this.support ? this.support.organizationId : organizationIdFor(session)) === this.organization
    );
  }
  chooseGoal(id: string): void {
    if (this.busy) return;
    const goal = this.goals.find((item) => item.id === id);
    if (!goal) return;
    if (this.goal !== id) {
      this.goal = id;
      this.purpose = goal.purpose;
      this.chooseChannel(goal.kind);
    }
  }
  nextStep(): void {
    if (!this.canContinue) {
      this.error = "Choose a goal or describe your objective.";
      return;
    }
    if (!this.goal) {
      const intent = this.objective.toLowerCase();
      const inferred = /\b(thank|appreciat)/.test(intent)
        ? "thanks"
        : /\b(welcome|new supporters|new donors)\b/.test(intent)
          ? "welcome"
          : /\b(event|invite|register|registration|rsvp)\b/.test(intent)
            ? "event"
            : /\b(donate|donations?|fundraising|fundraiser|donation appeal)\b/.test(
                  intent,
                )
              ? "donate"
              : /\b(update|milestone|news|progress)\b/.test(intent)
                ? "update"
                : "other";
      this.chooseGoal(inferred);
    }
    this.completedGoal = true;
    this.error = "";
    this.step = "details";
  }
  get availableChannels() {
    if (this.support?.sharedTemplates) return this.channels.filter(channel => !channel.id);
    return this.goal === "donate"
      ? this.channels.filter((channel) =>
          ["campaign", "general-fund"].includes(channel.id),
        )
      : this.channels;
  }
  backToDetails(): void {
    this.step = "details";
    this.revision = null;
    this.error = "";
  }
  chooseChannel(kind: string): void {
    if (this.support?.sharedTemplates) kind = "";
    this.resourceRequest?.unsubscribe();
    this.contextRequest?.unsubscribe();
    this.resourceFacts = [];
    this.loadingContext = false;
    this.resourceContextError = "";
    this.resourceKind = kind;
    this.resourceId = "";
    this.resources = [];
    this.resourceError = "";
    this.loadingResources = !!kind && kind !== "general-fund";
    if (!this.loadingResources) return;
    this.resourceRequest = this.catalog
      .load(this.organization, kind)
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe({
        next: (values) => {
          if (!this.sameActor()) return;
          this.resources = values;
          this.loadingResources = false;
          this.changes.markForCheck();
        },
        error: () => {
          this.resourceError =
            "We could not load this channel. Try loading it again.";
          this.loadingResources = false;
          this.changes.markForCheck();
        },
      });
  }
  get reviewBlocks() {
    return this.proposal && this.proposal.mode !== "subject"
      ? allEmailBlocks(this.proposal.document).filter((block) =>
          ["heading", "text", "button"].includes(block.type),
        )
      : [];
  }
  get hasContentToImprove(): boolean {
    const hasText = (value: string | undefined): boolean =>
      !!value?.replace(/<[^>]*>/g, "").replace(/&nbsp;|&#160;|&#xA0;/gi, " ").trim();
    const subject = this.proposal?.mode === "subject"
      ? this.proposal.text : this.proposal?.subject || this.subject;
    return hasText(subject) || allEmailBlocks(this.currentDraft()).some(
      (block) => hasText(block.text) || hasText(block.callToAction?.action_label),
    );
  }
  get canUndoRevision(): boolean {
    return this.revisions.length > 0;
  }
  get currentRevisionText(): string {
    if (this.pendingMode === "refine")
      return allEmailBlocks(this.currentDraft())
        .filter((block) => ["heading", "text", "button"].includes(block.type))
        .map((block) => block.text)
        .join("\n\n");
    if (this.pendingMode === "subject")
      return (
        (this.proposal?.mode === "subject"
          ? this.proposal.text
          : this.proposal?.subject) || this.subject
      );
    return this.proposal
      ? allEmailBlocks(this.proposal.document).find(
          (block) => block.id === this.pendingTarget,
        )?.text || ""
      : this.selectedText;
  }
  generate(): void {
    if (this.busy) return;
    if (this.contentDictionaryLoading || this.contentDictionaryError) {
      this.error = this.contentDictionaryError || "Please wait for the content fields to load.";
      return;
    }
    const fieldError = personalizeError(this.activeContentFields, this.contentValues);
    if (fieldError) { this.error = fieldError; return; }
    if (this.goal === "other")
      this.purpose = (this.objective.trim() || this.topic.trim()).slice(0, 500);
    if (!this.purpose.trim()) {
      this.error = "Tell us what you would like this email to accomplish.";
      return;
    }

    this.send(
      "generate",
      "",
      [
        this.instruction,
        "Length: " + this.emailLength,
        this.emphasis && "Emphasize: " + this.emphasis,
        this.ctaPreference && "CTA preference: " + this.ctaPreference,
      ]
        .filter(Boolean)
        .join(" ")
        .slice(0, 500),
      false,
    );
  }
  refine(instruction = this.instruction, action = "rewrite"): void {
    if (this.busy || this.revision || !this.hasContentToImprove) return;
    if (!instruction.trim()) {
      this.error = "Describe the change you would like.";
      return;
    }
    if (this.refinementScope === "email" && action !== "subject") {
      this.pendingMode = "refine";
      this.pendingTarget = "";
      this.send("refine", "", instruction, true);
      return;
    }
    const subject = this.improveSubject || action === "subject";
    const id = this.proposal
      ? this.selectedReviewBlock || this.reviewBlocks[0]?.id || ""
      : this.blockId;
    const block = this.proposal
      ? allEmailBlocks(this.proposal.document).find((item) => item.id === id)
      : allEmailBlocks(this.document).find((item) => item.id === id);
    if (
      !subject &&
      (!block ||
        (!["heading", "text", "button", "header", "footer"].includes(
          block.type,
        ) &&
          !block.callToAction))
    ) {
      this.error =
        "Select a heading, paragraph, or untracked button to improve.";
      return;
    }
    if (this.busy || this.revision) return;
    this.pendingTarget = id;
    this.pendingMode = subject
      ? "subject"
      : block?.type === "button" || !!block?.callToAction
        ? "cta"
        : action;
    this.send(
      this.pendingMode,
      subject
        ? (this.proposal?.mode === "subject"
            ? this.proposal.text
            : this.proposal?.subject) || this.subject
        : block?.callToAction?.action_label || block?.text || "",
      instruction,
      true,
    );
  }
  private send(
    mode: string,
    text: string,
    instruction: string,
    refining: boolean,
  ): void {
    if (this.busy) return;
    const session = this.sessions.session();
    if (!session || !this.sameActor()) {
      this.error =
        "Your session changed. Close the assistant and sign in again.";
      return;
    }
    if (
      !this.support?.canCreateTemplates && !emailBuilderEnabledForOrganization(this.organization)
    ) {
      this.error = "AI email assistance is not enabled for this organization.";
      return;
    }
    if (
      this.proposal &&
      (this.base !== JSON.stringify(this.document) ||
        this.baseSubject !== this.subject)
    ) {
      this.error =
        "Your template changed. Start over to work from its latest version.";
      return;
    }
    if (!this.proposal) {
      this.base = JSON.stringify(this.document);
      this.baseSubject = this.subject;
    }
    this.lastRequest = { mode, text, instruction, refining };
    const version = ++this.requestVersion;
    const originalDraft = JSON.stringify(this.proposal);
    this.busy = true;
    this.error = "";
    this.revision = null;
    this.changes.markForCheck();
    this.request = defer(() => this.service.generate(session, {
        mode,
        text,
        purpose: this.purpose,
        tone: this.tone,
        audience: this.audienceId ? "" : "Supporters and community members",
        facts: [this.objective, this.topic, this.detail]
          .filter(Boolean)
          .join("\n")
          .slice(0, 6000),
        ...(mode === "refine"
          ? { editor_json: JSON.stringify(this.currentDraft()) }
          : {}),
        resource_kind:
          this.resourceId || this.resourceKind === "general-fund"
            ? this.resourceKind
            : "",
        resource_id: this.resourceId,
        audience_id: this.audienceId,
        instruction: this.contentFields.length && mode === "generate" ? "" : instruction,
        ...(this.contentFields.length && this.goal ? {
          goal: this.goal,
          content_tokens: JSON.stringify(personalizeValues(this.activeContentFields, this.contentValues)),
        } : {}),
      }))
      .pipe(
        take(1),
        takeUntilDestroyed(this.destroy),
        finalize(() => {
          if (version === this.requestVersion) {
            this.busy = false;
            this.changes.markForCheck();
          }
        }),
      )
      .subscribe({
        next: (proposal) => {
          if (version !== this.requestVersion) return;
          if (originalDraft !== JSON.stringify(this.proposal) || this.base !== JSON.stringify(this.document) || this.baseSubject !== this.subject) {
            this.busy = false;
            this.error =
              "Your draft changed while AI was working. Your edits have been kept.";
            this.changes.markForCheck();
            return;
          }
          this.busy = false;
          if (!this.sameActor()) {
            this.error = "Your session changed. Reopen the assistant.";
            this.changes.markForCheck();
            return;
          }
          if (refining) {
            const tokens = (value: string): string[] =>
              value.match(/\[[A-Z][A-Z0-9_]*\]|\{\{[^{}]+\}\}/g) || [];
            const before =
              mode === "refine"
                ? allEmailBlocks(this.currentDraft())
                    .map((block) => block.text)
                    .join("\n")
                : text;
            const after =
              mode === "refine"
                ? allEmailBlocks(proposal.document)
                    .map((block) => block.text)
                    .join("\n")
                : proposal.text;
            if (
              tokens(before).some((token) => !tokens(after).includes(token))
            ) {
              this.error =
                "The revision removed personalization. Your draft is unchanged; try again.";
              this.changes.markForCheck();
              return;
            }
            this.revision = proposal;
          } else {
            proposal.document = inheritEmailBranding(
              proposal.document,
              this.document,
            );
            this.target = "";
            this.proposal = proposal;
            this.step = "review";
            this.selectedReviewBlock = this.reviewBlocks[0]?.id || "";
            this.revisions = [];
            this.invalidatePreview();
            if (this.openEditorOnGenerate && mode === "generate") {
              this.apply();
              return;
            }
          }
          this.changes.markForCheck();
        },
        error: (failure) => {
          if (version !== this.requestVersion) return;
          this.busy = false;
          const rejection = structuredApiRejection(failure);
          this.error =
            failure?.status === 401
              ? "Your session expired. Sign in again before retrying."
              : failure?.status === 403
                ? "AI assistance is unavailable for this organization or route. Ask your administrator to check access."
                : failure?.name === "TimeoutError"
                  ? "This is taking longer than expected. Your email and details are safe. Try again."
                  : rejection?.message || (failure instanceof ApiResponseError && failure.status >= 400 && failure.status < 500 ? failure.message : "We could not prepare your email right now. Your email and details are safe. Please try again.");
          this.changes.markForCheck();
        },
      });
  }
  acceptRevision(): void {
    if (!this.revision || this.busy) return;
    if (this.proposal) {
      this.revisions.push(structuredClone(this.proposal));
      if (this.pendingMode === "refine") {
        this.proposal.document = structuredClone(this.revision.document);
        if (this.proposal.mode !== "generate") this.proposal.mode = "refine";
      } else if (this.pendingMode === "subject") {
        this.proposal.subject = this.revision.text;
        if (this.proposal.mode === "subject")
          this.proposal.text = this.revision.text;
      } else {
        const block = allEmailBlocks(this.proposal.document).find(
          (item) => item.id === this.pendingTarget,
        );
        if (block) {
          block.text = this.revision.text;
          if (this.proposal.mode !== "generate")
            this.proposal.text = this.revision.text;
        }
      }
    } else {
      this.proposal = structuredClone(this.revision);
      if (this.pendingMode === "refine") this.proposal.subject = this.subject;
      if (this.proposal.mode !== "refine") {
        const copy = this.proposal.document.blocks.find(
          (block) => block.type === "text",
        );
        if (copy) copy.text = this.proposal.text;
      }
      this.target = this.pendingMode === "subject" ? "" : this.pendingTarget;
      if (this.pendingMode === "refine") {
        this.proposal.document = structuredClone(this.revision.document);
        if (this.proposal.mode !== "generate") this.proposal.mode = "refine";
      } else if (this.pendingMode === "subject") {
        this.proposal.subject = this.revision.text;
        if (this.proposal.mode === "subject")
          this.proposal.text = this.revision.text;
      }
      this.step = "review";
      this.selectedReviewBlock = this.reviewBlocks[0]?.id || "";
    }
    this.revision = null;
    this.invalidatePreview();
  }
  undoRevision(): void {
    const previous = this.revisions.pop();
    if (previous) {
      this.proposal = previous;
      this.invalidatePreview();
    }
  }
  editBlock(id: string, text: string): void {
    const block =
      this.proposal &&
      allEmailBlocks(this.proposal.document).find((item) => item.id === id);
    if (!block || this.busy || this.revision) return;
    block.text = text;
    if (this.proposal!.mode !== "generate") this.proposal!.text = text;
    this.revision = null;
    this.invalidatePreview();
  }
  invalidatePreview(): void {
    this.previewRequest?.unsubscribe();
    this.previewHtml = "";
    this.previewBusy = false;
  }
  currentDraft(): EmailDocument {
    if (this.proposal?.mode === "generate" || this.proposal?.mode === "refine")
      return structuredClone(this.proposal.document);
    const document = structuredClone(this.document);
    if (this.proposal && this.proposal.mode !== "subject") {
      const block = allEmailBlocks(document).find(
        (item) => item.id === this.target,
      );
      if (block) {
        if (block.callToAction)
          block.callToAction.action_label = this.proposal.text;
        else block.text = this.proposal.text;
      }
    }
    return document;
  }
  preview(): void {
    this.reviewTab = "Preview";
    if (!this.proposal || !this.sameActor()) return;
    const preview = this.currentDraft();
    this.previewBusy = true;
    this.previewError = "";
    this.previewHtml = "";
    this.previewRequest?.unsubscribe();
    this.previewRequest = this.crm
      .previewEmailTemplateHtml(this.organization, {
        editor_json: JSON.stringify(preview),
        hide_top_banner: this.hideTopBanner,
        action_section: {
          title: "",
          actions: allEmailBlocks(preview).flatMap((block) =>
            block.callToAction ? [block.callToAction] : [],
          ),
        },
        ...(this.sessions.session()?.accountType.toLowerCase() === "staff"
          ? { owner_account_id: this.organization }
          : {}),
      })
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe({
        next: (response) => {
          this.previewBusy = false;
          if (!this.sameActor()) return;
          const value = objectFromApi<Record<string, unknown>>(response);
          this.previewHtml = sanitizeTemplateBody(
            String(value["template_html"] || "")
              .replaceAll("[ACTIONS]", String(value["action_html"] || ""))
              .replaceAll("[MESSAGE]", ""),
          );
          if (!this.previewHtml)
            this.previewError = "The preview is unavailable. Try again.";
          this.changes.markForCheck();
        },
        error: () => {
          this.previewBusy = false;
          this.previewError =
            "The preview could not be loaded. Your draft is safe.";
          this.changes.markForCheck();
        },
      });
  }
  apply(): void {
    if (!this.proposal || this.busy || this.revision) return;
    if (
      !this.sameActor() ||
      JSON.stringify(this.document) !== this.base ||
      this.subject !== this.baseSubject
    ) {
      this.error =
        "Your template or session changed. Start over before applying.";
      return;
    }
    if (
      (this.proposal.mode === "generate" || this.proposal.mode === "subject") &&
      !this.proposal.subject.trim()
    ) {
      this.error = "Enter a subject before applying.";
      return;
    }
    const invalid = validateEmail(this.proposal.document);
    if (invalid) {
      this.error = invalid;
      return;
    }
    this.applyProposal.emit({
      base: this.base,
      baseSubject: this.baseSubject,
      subject: this.proposal.subject || undefined,
      blockId: this.target,
      proposal: structuredClone(this.proposal),
    });
    this.close();
  }
  startOver(): void {
    if (this.busy) return;
    this.proposal = null;
    this.revision = null;
    this.revisions = [];
    this.step = "goal";
    this.error = "";
    this.invalidatePreview();
  }
  close(): void {
    this.requestVersion++;
    this.busy = false;
    this.request?.unsubscribe();
    this.resourceRequest?.unsubscribe();
    this.contextRequest?.unsubscribe();
    this.previewRequest?.unsubscribe();
    this.closed.emit();
  }
}
