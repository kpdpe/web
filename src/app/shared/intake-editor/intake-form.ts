import { FormBuilder, FormControl, Validators } from "@angular/forms";
import { IntakeBankAccount } from "../ui/intake-bank-account.component";
import { DonationIntervalConfiguration, intervalErrors, legacyInterval, givingFrequencies } from './donation-intervals';

import type { RegistrationField } from "../registration-additional-info/registration-additional-info.component";

/** Context preserves existing Campaign and Home Page defaults and validators. */
export type IntakeContext = "campaign" | "home";
export function normalizeIntakeSettings(
  response: Record<string, unknown>,
): Record<string, unknown> {
  const data = recordValue(response["data"]) ?? response;
  return recordValue(data["intake_settings"]) ?? data;
}

export function createIntakeForm(builder: FormBuilder, context: IntakeContext) {
  return builder.group({
    intervalConfigurations: new FormControl<DonationIntervalConfiguration[] | null>(null),
    maximumPredefinedAmounts: [0],
    configurationRevision: [0],
    supportedIntervals: new FormControl<string[] | null>(null),
    currencies: new FormControl<string[]>(['USD'], { nonNullable: true }),
    optimization: [false],
    useOrganizationBranding: [false],
    additionalInformationEnabled: [false],
    additionalInformationVersion: [""],
    additionalInformationFields: new FormControl<RegistrationField[]>([], { nonNullable: true }),
    backgroundColor: ["#502488", Validators.required],
    primaryColor: ["#3AB04C", Validators.required],
    buttonColor: ["#3AB04C", Validators.required],
    buttonTextColor: ["#FFFFFF", Validators.required],
    displayImage: [false],
    callToAction: [context === "campaign" ? "Enter Donation Amount" : ""],
    buttonLabel: ["donate", context === "home" ? Validators.required : []],
    defaultFrequency: [
      "onetime",
      context === "home" ? Validators.required : [],
    ],
    recommendedFrequency: [""],
    recurringFrequencies: [
      ["onetime"],
      context === "campaign" ? Validators.required : [],
    ],
    trackingLabel: [""],
    trackingCodes: [""],
    allowTrackingCode: [false],
    allowSwiftPayments: [false],
    allowCryptoPayment: [false],
    allowPaypalCommercePaypalPayment: [false],
    allowPaypalCommerceVenmoPayment: [false],
    predefinedAmounts: builder.array([
      createDonationAmount(builder, 25),
      createDonationAmount(builder, 50),
      createDonationAmount(builder, 100),
    ]),
    allowCustomDonation: [true],
    minimumDonationAmount: [1, [Validators.required, Validators.min(1)]],
    payerCoverFee: [true],
    allowAchPayment: [false],
    allowVenmoPayment: [false],
    allowPaypalPayment: [false],
  });
}
export type IntakeForm = ReturnType<typeof createIntakeForm>;
export function createDonationAmount(
  builder: FormBuilder,
  amount = 1,
  description = "",
  frequency = "onetime",
) {
  return builder.group({
    amount: [amount, [Validators.required, Validators.min(1)]],
    description: [description],
    frequency: [frequency.trim() || "onetime", Validators.required],
  });
}
export function patchIntakeForm(
  form: IntakeForm,
  builder: FormBuilder,
  settings: Record<string, unknown>,
  context: IntakeContext,
): void {
  const booleanValue = (value: unknown) =>
    value === true ||
    value === "true" ||
    (context === "campaign" && (value === 1 || value === "1"));
  const amounts = form.controls.predefinedAmounts;
  amounts.clear();
  if (Array.isArray(settings["predefined_amounts"])) {
    for (const item of settings["predefined_amounts"]) {
      const amount = recordValue(item);
      amounts.push(
        createDonationAmount(
          builder,
          numberValue(amount?.["amount"], 0, context),
          stringValue(amount?.["description"]),
          stringValue(amount?.["frequency"]),
        ),
      );
    }
  }
  const additional = recordValue(settings["additional_information"]);
  form.patchValue({
    maximumPredefinedAmounts: Number(settings['maximum_predefined_amounts'] ?? 0),
    configurationRevision: Number(settings['configuration_revision'] ?? 0),
    supportedIntervals: Array.isArray(settings['available_donation_intervals']) ? settings['available_donation_intervals'] as string[] : null,
    currencies: Array.isArray(settings['allow_currencies']) ? settings['allow_currencies'] as string[] : ['USD'],
    intervalConfigurations: Array.isArray(settings['interval_configurations'])
      ? (structuredClone(settings['interval_configurations']) as DonationIntervalConfiguration[]).map(configuration => ({
        ...configuration,
        amounts: [...configuration.amounts].sort((left, right) => left.display_order - right.display_order),
        allow_custom_amount: configuration.allow_custom_amount == null
          ? settings['allow_custom_donation'] === undefined
            ? true
            : booleanValue(settings['allow_custom_donation'])
          : booleanValue(configuration.allow_custom_amount),
      }))
      : Number(settings['maximum_predefined_amounts']) > 0 &&
        (!Array.isArray(settings['allow_currencies']) ||
          (settings['allow_currencies'].length === 1 && settings['allow_currencies'][0] === 'USD'))
        ? (Array.isArray(settings['recurring_frequencies']) && settings['recurring_frequencies'].length
          ? settings['recurring_frequencies'] as string[] : ['onetime']).map(interval => legacyInterval(settings, interval))
        : null,
    optimization: context === "campaign" && settings["optimization"] === true,
    additionalInformationEnabled: additional?.["enabled"] === true,
    additionalInformationVersion: String(additional?.["version"] ?? ""),
    additionalInformationFields: Array.isArray(additional?.["fields"]) ? additional["fields"] as RegistrationField[] : [],
    backgroundColor: stringValue(settings["background_color"]) || "#502488",
    useOrganizationBranding: settings["use_organization_branding"] === true,
    primaryColor: stringValue(settings["primary_color"]) || "#3AB04C",
    buttonColor: stringValue(settings["button_color"]) || "#3AB04C",
    buttonTextColor: stringValue(settings["button_text_color"]) || "#FFFFFF",
    displayImage: booleanValue(settings["display_image"]),
    callToAction:
      stringValue(settings["call_to_action"]) ||
      (context === "campaign" ? "Enter Donation Amount" : ""),
    buttonLabel: stringValue(settings["button_label"]) || "donate",
    defaultFrequency: stringValue(settings["default_frequency"]) || "onetime",
    recommendedFrequency: stringValue(settings["recommended_frequency"]) || "",
    recurringFrequencies: Array.isArray(settings["recurring_frequencies"])
      ? settings["recurring_frequencies"]
          .map((item) =>
            context === "home" ? stringValue(item) : String(item),
          )
          .filter((item) => context === "campaign" || Boolean(item))
      : ["onetime"],
    trackingLabel: stringValue(
      recordValue(settings["tracking_code"])?.["label"],
    ),
    trackingCodes: Array.isArray(
      recordValue(settings["tracking_code"])?.["code_list"],
    )
      ? (recordValue(settings["tracking_code"])!["code_list"] as unknown[])
          .map((item) =>
            context === "home" ? stringValue(item) : String(item),
          )
          .filter((item) => context === "campaign" || Boolean(item))
          .join(", ")
      : "",
    allowTrackingCode: booleanValue(settings["allow_tracking_code"]),
    allowSwiftPayments: booleanValue(settings["allow_swift_payments"]),
    allowCryptoPayment: booleanValue(settings["allow_crypto_payment"]),
    allowPaypalCommercePaypalPayment: booleanValue(
      settings["allow_paypal_commerce_paypal_payment"],
    ),
    allowPaypalCommerceVenmoPayment: booleanValue(
      settings["allow_paypal_commerce_venmo_payment"],
    ),
    allowCustomDonation:
      context === "campaign" && settings["allow_custom_donation"] === undefined
        ? true
        : booleanValue(settings["allow_custom_donation"]),
    minimumDonationAmount: numberValue(settings["minimum_donation_amount"], 1, context),
    payerCoverFee:
      settings["payer_cover_fee"] === undefined
        ? true
        : booleanValue(settings["payer_cover_fee"]),
    allowAchPayment: booleanValue(settings["allow_ach_payment"]),
    allowVenmoPayment: booleanValue(settings["allow_venmo_payment"]),
    allowPaypalPayment: booleanValue(settings["allow_paypal_payment"]),
  });
}
export function intakePayload(
  form: IntakeForm,
  bankAccount: IntakeBankAccount | null,
  context: IntakeContext,
): Record<string, unknown> {
  const value = form.getRawValue();
  return {
    ...(value.intervalConfigurations === null ? {} : {
      interval_configurations: value.intervalConfigurations.map(configuration => ({
        ...configuration, allow_custom_amount: configuration.allow_custom_amount ?? value.allowCustomDonation,
      })), allow_currencies: value.currencies,
      configuration_revision: value.configurationRevision,
    }),
    ...(context === "campaign" ? { optimization: value.optimization === true } : {}),
    campaign_bank_account: bankAccount,
    background_color: value.backgroundColor,
    use_organization_branding: value.useOrganizationBranding === true,
    primary_color: value.primaryColor,
    button_color: value.buttonColor,
    button_text_color: value.buttonTextColor,
    additional_information: {
      enabled: value.additionalInformationEnabled === true,
      version: value.additionalInformationVersion ?? "",
      fields: value.additionalInformationFields,
    },
    display_image: value.displayImage,
    call_to_action: value.callToAction,
    button_label: value.buttonLabel,
    default_frequency: value.defaultFrequency,
    recommended_frequency: value.recommendedFrequency,
    recurring_frequencies:
      context === "home"
        ? (value.recurringFrequencies ?? ["onetime"])
        : value.recurringFrequencies,
    tracking_code: trackingCodeSettings(
      value.allowTrackingCode === true,
      value.trackingLabel ?? "",
      value.trackingCodes ?? "",
    ),
    allow_tracking_code: value.allowTrackingCode,
    allow_swift_payments: value.allowSwiftPayments,
    allow_crypto_payment: value.allowCryptoPayment,
    allow_paypal_commerce_paypal_payment:
      value.allowPaypalCommercePaypalPayment,
    allow_paypal_commerce_venmo_payment: value.allowPaypalCommerceVenmoPayment,
    predefined_amounts: value.predefinedAmounts,
    allow_custom_donation: value.allowCustomDonation,
    minimum_donation_amount: value.minimumDonationAmount,
    payer_cover_fee: value.payerCoverFee,
    allow_ach_payment: value.allowAchPayment,
    allow_venmo_payment: value.allowVenmoPayment,
    allow_paypal_payment: value.allowPaypalPayment,
  };
}

export function intakePreviewSettings(
  form: IntakeForm,
  recommendedFrequency: string,
  hasUnsavedChanges = true,
): Record<string, unknown> | null {
  if (!hasUnsavedChanges) return null;
  const value = form.getRawValue();
  const previewSettings = {
    use_organization_branding: value.useOrganizationBranding === true,
    allow_tracking_code: value.allowTrackingCode === true,
    tracking_code: trackingCodeSettings(
      value.allowTrackingCode === true,
      value.trackingLabel ?? "",
      value.trackingCodes ?? "",
    ),
  };
  if (value.intervalConfigurations === null) return previewSettings;
  return {
    ...previewSettings,
    interval_configurations: value.intervalConfigurations,
    recurring_frequencies: value.recurringFrequencies,
    default_frequency: value.defaultFrequency,
    recommended_frequency: recommendedFrequency,
    minimum_donation_amount: value.minimumDonationAmount,
    allow_currencies: value.currencies,
  };
}
export function hasInvalidIntakeOptions(form: IntakeForm): boolean {
  const settings = form.getRawValue();
  return Boolean(
    !settings.recurringFrequencies?.length ||
    new Set(settings.recurringFrequencies).size !== settings.recurringFrequencies?.length ||
    settings.recurringFrequencies?.some(interval => !givingFrequencies.some(option => option.value === interval)) ||
    (settings.supportedIntervals !== null && settings.recurringFrequencies?.some(interval => !settings.supportedIntervals!.includes(interval))) ||
    (settings.intervalConfigurations !== null && intervalErrors(settings.intervalConfigurations,
      settings.recurringFrequencies ?? [], settings.minimumDonationAmount ?? 1,
      settings.maximumPredefinedAmounts ?? 0,
      Math.min(...settings.currencies.map(currency => new Intl.NumberFormat('en', { style: 'currency', currency })
        .resolvedOptions().maximumFractionDigits ?? 2))).length > 0) ||
    (settings.intervalConfigurations === null && !settings.allowCustomDonation &&
      settings.predefinedAmounts.length === 0) ||
    !(settings.recurringFrequencies ?? []).includes(
      settings.defaultFrequency ?? "",
    ) ||
    (settings.recommendedFrequency &&
      !(settings.recurringFrequencies ?? []).includes(
        settings.recommendedFrequency,
      )),
  );
}
function stringValue(value: unknown): string {
  return typeof value === "string"
    ? value
    : value === null || value === undefined
      ? ""
      : String(value);
}
function numberValue(value: unknown, fallback: number, context: IntakeContext): number {
  const parsed = Number(context === 'home' ? value : value ?? NaN);
  return Number.isFinite(parsed) ? parsed : fallback;
}
function recordValue(value: unknown): Record<string, unknown> | null {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}
function splitCsv(value: unknown): string[] {
  return stringValue(value)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}
function trackingCodeSettings(
  enabled: boolean,
  label: string,
  codes: string,
): Record<string, unknown> | undefined {
  if (!enabled) return undefined;
  const codeList = splitCsv(codes);
  return {
    label,
    codes: codeList.join(","),
    code_list: codeList,
  };
}
