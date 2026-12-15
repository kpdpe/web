import { ChangeDetectorRef } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { Subject, of, throwError } from "rxjs";
import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
vi.mock(
  "@syncfusion/ej2-angular-buttons",
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_target, name) => (name === "then" ? undefined : class {}),
      },
    ),
);
vi.mock(
  "@syncfusion/ej2-angular-inputs",
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_target, name) => (name === "then" ? undefined : class {}),
      },
    ),
);
vi.mock(
  "@syncfusion/ej2-angular-dropdowns",
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_target, name) => (name === "then" ? undefined : class {}),
      },
    ),
);
vi.mock(
  "@syncfusion/ej2-angular-popups",
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_target, name) => (name === "then" ? undefined : class {}),
      },
    ),
);
import { AuthSessionService } from "../../core/auth/auth-session.service";
import { appEnvironment } from "../../core/config/app-environment";
import { CrmService } from "../../features/crm/crm.service";
import { EmailAiAssistantComponent } from "./email-ai-assistant.component";
import { EmailAiProposalService } from "./email-ai-proposal.service";
import { EmailResourceCatalogService } from "./email-resource-catalog.service";
import { EmailBuilderComponent } from "./email-builder.component";
import { blankEmail, newEmailBlock } from "./email-document";

describe("guided email assistant", () => {
  const originalOrganizations = appEnvironment.emailBuilderOrganizations;
  let assistant: EmailAiAssistantComponent;
  let response: Subject<any>;
  let session: any;
  const service = { generate: vi.fn() };
  const crm = {
    getGroups: vi.fn(() =>
      of({
        groups: [
          {
            contact_group_id: "group-a",
            name: "Supporters",
            contacts: ["private"],
          },
        ],
      }),
    ),
    previewEmailTemplateHtml: vi.fn(),
    getTokenGlossary: vi.fn(() => of([])),
  };
  const catalog = {
    goalSuggestions: vi.fn(() =>
      of({ event: "You have an upcoming open event" }),
    ),
    organizationFacts: vi.fn(() =>
      of([{ label: "Organization", value: "Community Foundation" }]),
    ),
    resourceFacts: vi.fn(() =>
      of([{ label: "Location", value: "Community Hall" }]),
    ),
    load: vi.fn(() =>
      of([{ id: "event-a", name: "Community event", kind: "event" }]),
    ),
  };
  function draft() {
    return {
      mode: "generate",
      text: "Original body",
      subject: "Invitation",
      document: {
        ...blankEmail(),
        blocks: [
          { ...newEmailBlock("heading"), text: "Join us" },
          { ...newEmailBlock("text"), text: "Original body" },
        ],
      },
    };
  }
  beforeEach(() => {
    TestBed.resetTestingModule();
    vi.clearAllMocks();
    response = new Subject();
    service.generate.mockReturnValue(response);
    session = {
      accountId: "actor-a",
      organizationId: "org-a",
      accountType: "staff",
    };
    (appEnvironment as any).emailBuilderOrganizations = ["org-a"];
    TestBed.configureTestingModule({
      providers: [
        { provide: ChangeDetectorRef, useValue: { markForCheck: vi.fn() } },
        { provide: AuthSessionService, useValue: { session: () => session } },
        { provide: EmailAiProposalService, useValue: service },
        { provide: EmailResourceCatalogService, useValue: catalog },
        { provide: CrmService, useValue: crm },
      ],
    });
    assistant = TestBed.runInInjectionContext(
      () => new EmailAiAssistantComponent(),
    );
    assistant.document = { ...blankEmail(), blocks: [newEmailBlock("text")] };
    assistant.subject = "Saved subject";
    assistant.ngOnInit();
  });
  afterEach(() => {
    (appEnvironment as any).emailBuilderOrganizations = originalOrganizations;
    TestBed.resetTestingModule();
  });
  function generate() {
    assistant.chooseGoal("event");
    assistant.nextStep();
    assistant.resourceId = "event-a";
    assistant.generate();
    response.next(draft());
  }

  it("activates busy before calling the service and handles synchronous exceptions", () => {
    assistant.chooseGoal("welcome");
    service.generate.mockImplementationOnce(() => {
      expect(assistant.busy).toBe(true);
      throw new Error("Network setup failed");
    });
    assistant.generate();
    expect(assistant.busy).toBe(false);
    expect(assistant.error).not.toBe("");
    expect(assistant.goal).toBe("welcome");
  });
  it("keeps busy until completion and prevents duplicate requests or conflicting navigation", () => {
    assistant.chooseGoal("welcome"); assistant.nextStep(); assistant.generate();
    expect(assistant.busy).toBe(true);
    assistant.generate(); assistant.navigate("goal"); assistant.requestClose();
    expect(service.generate).toHaveBeenCalledTimes(1);
    expect(assistant.step).toBe("details");
    expect(assistant.discardRequested).toBe(false);
    response.next(draft());
    expect(assistant.busy).toBe(false);
  });
  it("opens the existing editor on CRM creation success but preserves other assistant entry points", () => {
    assistant.openEditorOnGenerate = true;
    const applied = vi.spyOn(assistant.applyProposal, "emit");
    const closed = vi.spyOn(assistant.closed, "emit");
    generate();
    expect(applied).toHaveBeenCalledTimes(1);
    expect(closed).toHaveBeenCalledTimes(1);
    expect(assistant.busy).toBe(false);
  });
  it("does not auto-apply a result over a manual edit made during generation", () => {
    assistant.openEditorOnGenerate = true;
    const applied = vi.spyOn(assistant.applyProposal, "emit");
    assistant.chooseGoal("welcome"); assistant.generate();
    assistant.document.blocks[0].text = "Newer manual content";
    response.next(draft());
    expect(applied).not.toHaveBeenCalled();
    expect(assistant.document.blocks[0].text).toBe("Newer manual content");
    expect(assistant.busy).toBe(false);
  });
  it("clears busy and detaches the operation when destroyed", () => {
    assistant.chooseGoal("welcome"); assistant.generate();
    TestBed.resetTestingModule();
    expect(assistant.busy).toBe(false);
    response.next(draft());
    expect(assistant.proposal).toBeNull();
  });
  it("uses explicit goal progression and preserves details when navigating backward", () => {
    assistant.chooseGoal("event");
    expect(assistant.step).toBe("goal");
    assistant.nextStep();
    expect(assistant.step).toBe("details");
    assistant.resourceId = "event-a";
    assistant.topic = "Community";
    assistant.step = "goal";
    assistant.chooseGoal("event");
    assistant.nextStep();
    expect(assistant.resourceId).toBe("event-a");
    expect(assistant.topic).toBe("Community");
    expect(catalog.load).toHaveBeenCalledWith("org-a", "event");
  });
  it("requires an objective but permits missing optional channel selections", () => {
    assistant.chooseGoal("other");
    assistant.nextStep();
    expect(assistant.step).toBe("goal");
    assistant.topic = "Welcome volunteers";
    assistant.nextStep();
    expect(assistant.step).toBe("details");
    assistant.chooseGoal("event");
    assistant.generate();
    expect(service.generate).toHaveBeenCalledWith(
      session,
      expect.objectContaining({ resource_kind: "", resource_id: "" }),
    );
  });
  it("sends references rather than audience members and prevents duplicate requests", () => {
    assistant.chooseGoal("event");
    assistant.resourceId = "event-a";
    assistant.audienceId = "group-a";
    assistant.generate();
    assistant.generate();
    expect(service.generate).toHaveBeenCalledTimes(1);
    const payload = service.generate.mock.calls[0][1];
    expect(payload).toMatchObject({
      resource_kind: "event",
      resource_id: "event-a",
      audience_id: "group-a",
    });
    expect(JSON.stringify(payload)).not.toContain("private");
    expect(assistant.busy).toBe(true);
    response.next(draft());
    expect(assistant.step).toBe("review");
    expect(assistant.busy).toBe(false);
  });
  it("stages revisions, preserves manual content, and supports reject and undo", () => {
    generate();
    assistant.refinementScope = "selection";
    assistant.selectedReviewBlock = assistant.proposal!.document.blocks[1].id;
    assistant.proposal!.document.blocks[0].text = "Manual headline";
    const revised = new Subject<any>();
    service.generate.mockReturnValue(revised);
    assistant.refine("Shorten the body");
    revised.next({
      mode: "rewrite",
      text: "Short body",
      subject: "",
      document: { ...blankEmail(), blocks: [newEmailBlock("text")] },
    });
    expect(assistant.proposal!.document.blocks[1].text).toBe("Original body");
    assistant.acceptRevision();
    expect(assistant.proposal!.document.blocks[1].text).toBe("Short body");
    expect(assistant.proposal!.document.blocks[0].text).toBe("Manual headline");
    assistant.undoRevision();
    expect(assistant.proposal!.document.blocks[1].text).toBe("Original body");
  });
  it("blocks apply after manual changes or organization changes", () => {
    generate();
    const apply = vi.spyOn(assistant.applyProposal, "emit");
    assistant.document.blocks[0].text = "A later edit";
    assistant.apply();
    expect(apply).not.toHaveBeenCalled();
    expect(assistant.error).toContain("changed");
    session = { ...session, organizationId: "org-b" };
    assistant.apply();
    expect(apply).not.toHaveBeenCalled();
  });
  it("preserves the current template and inputs after a failed request and retries safely", () => {
    assistant.chooseGoal("thanks");
    assistant.topic = "Our volunteers";
    const before = JSON.stringify(assistant.document);
    service.generate.mockReturnValue(throwError(() => ({ status: 403 })));
    assistant.generate();
    expect(assistant.error).toContain("unavailable");
    expect(assistant.topic).toBe("Our volunteers");
    expect(JSON.stringify(assistant.document)).toBe(before);
    service.generate.mockReturnValue(of(draft()));
    assistant.retry();
    expect(assistant.proposal?.subject).toBe("Invitation");
  });
  it("uses the existing organization renderer and preserves the header preference", () => {
    generate();
    assistant.hideTopBanner = true;
    crm.previewEmailTemplateHtml.mockReturnValue(
      of({ template_html: "<p>Branded email</p>", action_html: "" }),
    );
    assistant.preview();
    expect(crm.previewEmailTemplateHtml).toHaveBeenCalledWith(
      "org-a",
      expect.objectContaining({
        hide_top_banner: true,
        owner_account_id: "org-a",
        editor_json: expect.any(String),
      }),
    );
    expect(assistant.previewHtml).toContain("Branded email");
  });
  it("cancels outstanding work when dismissed", () => {
    assistant.chooseGoal("thanks");
    assistant.generate();
    assistant.close();
    response.next(draft());
    expect(assistant.proposal).toBeNull();
  });
  it("accepts natural-language intent without requiring a card", () => {
    assistant.objective = "Ask supporters to help our winter shelter";
    assistant.nextStep();
    expect(assistant.step).toBe("details");
    assistant.generate();
    expect(service.generate).toHaveBeenCalledWith(
      session,
      expect.objectContaining({
        purpose: assistant.objective,
        facts: assistant.objective,
      }),
    );
  });
  it("infers a donation goal and keeps the original instruction", () => {
    assistant.objective = "Request donations for our winter shelter";
    assistant.nextStep();
    expect(assistant.goal).toBe("donate");
    expect(assistant.resourceKind).toBe("campaign");
    assistant.generate();
    expect(service.generate.mock.calls[0][1].facts).toContain(
      assistant.objective,
    );
  });
  it("applies subject, preview and editable blocks only after explicit acceptance", () => {
    generate();
    const applied = vi.spyOn(assistant.applyProposal, "emit");
    assistant.proposal!.document.previewText = "Inbox preview";
    expect(applied).not.toHaveBeenCalled();
    assistant.apply();
    expect(applied).toHaveBeenCalledWith(
      expect.objectContaining({
        subject: "Invitation",
        proposal: expect.objectContaining({
          document: expect.objectContaining({ previewText: "Inbox preview" }),
        }),
      }),
    );
  });
  it("combines a selected goal with custom instructions and goal-specific details", () => {
    assistant.chooseGoal("donate");
    assistant.objective = "Keep it warm";
    assistant.detail = "Support our shelter";
    assistant.generate();
    expect(service.generate.mock.calls[0][1].facts).toContain(
      "Support our shelter",
    );
    expect(assistant.detailLabel).toBe("Fundraising objective");
  });
  it("loads selected context and clears it when switching sources", () => {
    assistant.chooseGoal("event");
    assistant.selectResource("event-a");
    expect(catalog.resourceFacts).toHaveBeenCalledWith(
      "org-a",
      "event",
      "event-a",
    );
    expect(assistant.contextSummary).toContainEqual({
      label: "Location",
      value: "Community Hall",
    });
    assistant.chooseChannel("campaign");
    expect(assistant.resourceFacts).toEqual([]);
  });
  it("defaults Improve to the complete current structured document", () => {
    assistant.setMode("Improve");
    assistant.refine("Improve clarity");
    expect(service.generate).toHaveBeenCalledWith(
      session,
      expect.objectContaining({
        mode: "refine",
        editor_json: JSON.stringify(assistant.document),
      }),
    );
    expect(assistant.document.blocks[0].text).toBe("Your message");
  });
  it("cancels generation without discarding inputs and ignores late results", () => {
    assistant.chooseGoal("thanks");
    assistant.generate();
    assistant.cancelGeneration();
    response.next(draft());
    expect(assistant.proposal).toBeNull();
    expect(assistant.goal).toBe("thanks");
    expect(assistant.busy).toBe(false);
  });
  it("keeps edits made while a generation response is pending", () => {
    generate();
    const later = new Subject<any>();
    service.generate.mockReturnValue(later);
    assistant.regenerate();
    assistant.proposal!.subject = "Manual subject";
    later.next(draft());
    expect(assistant.proposal!.subject).toBe("Manual subject");
    expect(assistant.revision).toBeNull();
  });
  it("blocks improvement requests for blank and whitespace-only emails", () => {
    assistant.subject = "";
    assistant.document = blankEmail();
    assistant.setMode("Improve");
    expect(assistant.hasContentToImprove).toBe(false);
    assistant.refine("Make it warmer");
    assistant.regenerate();
    assistant.document.blocks = [{ ...newEmailBlock("text"), text: "<p>&nbsp; </p>" }];
    expect(assistant.hasContentToImprove).toBe(false);
    assistant.refine("Improve subject", "subject");
    expect(service.generate).not.toHaveBeenCalled();
    assistant.setMode("Create");
    expect(assistant.mode).toBe("Create");
    expect(assistant.document.blocks[0].text).toBe("<p>&nbsp; </p>");
  });
  it("enables improvements when content is added and disables them when removed", () => {
    assistant.subject = "";
    assistant.document = blankEmail();
    assistant.document.blocks = [{ ...newEmailBlock("text"), text: "Welcome supporters" }];
    expect(assistant.hasContentToImprove).toBe(true);
    assistant.document.blocks = [];
    expect(assistant.hasContentToImprove).toBe(false);
    assistant.subject = "Welcome";
    expect(assistant.hasContentToImprove).toBe(true);
  });
  it("asks before discarding meaningful work", () => {
    assistant.objective = "Welcome supporters";
    const close = vi.spyOn(assistant.closed, "emit");
    assistant.requestClose();
    expect(assistant.discardRequested).toBe(true);
    expect(close).not.toHaveBeenCalled();
  });
  it("rejects revisions that remove personalization tokens", () => {
    assistant.document.blocks[0].text = "Dear [FIRST_NAME]";
    assistant.refine("Make this warmer");
    response.next({ ...draft(), mode: "refine" });
    expect(assistant.revision).toBeNull();
    expect(assistant.error).toContain("personalization");
  });
  it("submits new dictionary fields without adding a UI-specific mapping", () => {
    crm.getTokenGlossary.mockReturnValueOnce(of([{ token: "[CONTENT_IMPACT]", definition: "Impact", personalize: {
      label: "Impact", input_type: "multiline", required: true, max_length: 100, goals: ["donate"],
    } }] as any));
    assistant.loadContentDictionary();
    assistant.chooseGoal("donate");
    assistant.generate();
    expect(service.generate).not.toHaveBeenCalled();
    expect(assistant.error).toContain("Impact is required");
    assistant.contentValues["[CONTENT_IMPACT]"] = "Provide 100 meals";
    assistant.generate();
    expect(JSON.parse(service.generate.mock.calls[0][1].content_tokens)).toEqual({ "[CONTENT_IMPACT]": "Provide 100 meals" });
  });
});

describe("subject and content application history", () => {
  it("undoes and redoes a subject-only proposal without changing blocks", () => {
    const editor = new EmailBuilderComponent();
    editor.document = { ...blankEmail(), blocks: [newEmailBlock("text")] };
    editor.subject = "Original";
    editor.ngOnChanges();
    const before = JSON.stringify(editor.history.document);
    editor.applyAiProposal({
      base: before,
      baseSubject: "Original",
      subject: "Improved",
      blockId: "",
      proposal: {
        mode: "subject",
        text: "Improved",
        subject: "Improved",
        document: blankEmail(),
      },
    });
    expect(editor.subject).toBe("Improved");
    expect(JSON.stringify(editor.history.document)).toBe(before);
    editor.undo();
    expect(editor.subject).toBe("Original");
    editor.redo();
    expect(editor.subject).toBe("Improved");
  });
  it("rejects stale subjects and preserves unrelated block styles", () => {
    const editor = new EmailBuilderComponent();
    editor.document = {
      ...blankEmail(),
      blocks: [newEmailBlock("text"), newEmailBlock("heading")],
    };
    editor.subject = "Manual";
    editor.ngOnChanges();
    const before = JSON.stringify(editor.history.document);
    editor.applyAiProposal({
      base: before,
      baseSubject: "Old",
      subject: "AI",
      blockId: "",
      proposal: {
        mode: "generate",
        text: "",
        subject: "AI",
        document: blankEmail(),
      },
    });
    expect(JSON.stringify(editor.history.document)).toBe(before);
    expect(editor.subject).toBe("Manual");
  });
});

describe("manual subject protection", () => {
  it("does not undo a later manual subject edit when undoing a body edit", () => {
    const editor = new EmailBuilderComponent();
    editor.document = blankEmail();
    editor.subject = "Original";
    editor.ngOnChanges();
    editor.add("text");
    editor.patch({ text: "Body edit" });
    editor.subject = "Later manual subject";
    editor.undo();
    expect(editor.subject).toBe("Later manual subject");
    editor.redo();
    expect(editor.subject).toBe("Later manual subject");
    editor.undo();
    expect(editor.subject).toBe("Later manual subject");
  });

});
