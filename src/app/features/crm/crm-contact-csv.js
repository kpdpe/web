// Field spellings and headers match Web's contact import/export contract.
export const CONTACT_EXPORT_COLUMNS = [
    ["first_name", "FirstName"],
    ["last_name", "LastName"],
    ["phone", "Phone"],
    ["email", "Email"],
    ["address_line_1", "AddressLine1"],
    ["address_line_2", "AddressLine2"],
    ["city", "City"],
    ["state", "State"],
    ["postal_code", "PostalCode"],
    ["country", "Country"],
    ["dob", "DOB"],
    ["contact_type", "ContactType"],
    ["gender", "Gender"],
    ["marrital_status", "MaritalStatus"],
    ["preferred_contact", "PreferredContactMethod"],
    ["email_optin", "EmailOptIn"],
    ["phone_optin", "PhoneOptIn"],
    ["mail_optin", "MailOptIn"],
].map(([field, headerText]) => ({ field, headerText, width: 200 }));
/** Read CSV quoting before validation; send the original content to the API. */
export function validateContactCsv(content) {
    if (!content.trim())
        throw new Error("The selected CSV file is completely empty.");
    const rows = [];
    let row = [];
    let value = "";
    let quoted = false;
    for (let index = 0; index < content.length; index++) {
        const character = content[index];
        if (character === '"') {
            if (quoted && content[index + 1] === '"') {
                value += '"';
                index++;
            }
            else
                quoted = !quoted;
        }
        else if (!quoted && (character === "," || character === "\n")) {
            row.push(value.trim());
            value = "";
            if (character === "\n") {
                rows.push(row);
                row = [];
            }
        }
        else
            value += character;
    }
    if (quoted)
        throw new Error("The selected CSV file has an unclosed quoted field.");
    row.push(value.trim());
    rows.push(row);
    const headers = rows.shift() ?? [];
    const records = rows.filter((record) => record.some((field) => field.length));
    if (!records.length)
        throw new Error("The selected CSV file has no records to import.");
    const emailIndex = headers.indexOf("Email");
    if (emailIndex < 0)
        throw new Error("Email field is required in the CSV file.");
    if (records.some((record) => !record[emailIndex]))
        throw new Error("Email field cannot be empty in the CSV file.");
}
