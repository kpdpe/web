import { CONTACT_EXPORT_COLUMNS, validateContactCsv } from "./crm-contact-csv";

describe("CRM contact CSV contract", () => {
  it("preserves all 18 source headers and the legacy marital-status field", () => {
    expect(CONTACT_EXPORT_COLUMNS).toHaveLength(18);
    expect(CONTACT_EXPORT_COLUMNS).toContainEqual(
      expect.objectContaining({
        field: "marrital_status",
        headerText: "MaritalStatus",
      }),
    );
  });
  it("accepts quoted commas, escaped quotes, multiline fields, BOM and trailing blank rows", () => {
    expect(() =>
      validateContactCsv(
        '\uFEFFFirstName,Email\r\n"A, ""B""\nC",a@example.org\r\n\r\n',
      ),
    ).not.toThrow();
  });
  it.each(["email", "EMAIL", " eMaIl ", "\uFEFFEmail"])(
    "accepts the API email header variant %s",
    (header) => {
      expect(() =>
        validateContactCsv(header + ",Company\r\na@example.invalid,Example"),
      ).not.toThrow();
    },
  );
  it("checks the matched column even when it is not first", () => {
    expect(() => validateContactCsv("Company, EMAIL \nExample,")).toThrow(
      "cannot be empty",
    );
  });
  it.each([
    ["Email,email\na@example.invalid,b@example.invalid", "unique"],
    ["Email,Name, NAME \na@example.invalid,A,B", "unique"],
    ["Email,  \na@example.invalid,A", "nonempty"],
    ["", "completely empty"],
    ["Email\n", "no records"],
    ["FirstName\nJoe", "required"],
    ["FirstName,Email\nJoe,joe@example.org\nJane,", "cannot be empty"],
    ['FirstName,Email\n"Joe,joe@example.org', "unclosed"],
  ])("rejects invalid CSV before submitting: %s", (content, message) => {
    expect(() => validateContactCsv(content)).toThrow(message);
  });
});
