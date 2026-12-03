# Resource Center email landing pages

Publish the resource in the target environment, then use its content ID in:

`/resource-center/view?resourceId=CONTENT_ID&utm_source=ccda&utm_medium=email&utm_campaign=nonprofit_outreach`

`/resources/view` is an equivalent route. URL-encode the content ID and campaign values. For CalNonprofits, change `utm_source` to `calnonprofits`.

The public page reuses the Resource Center detail view, including title, summary, body, available images/video and an Open PDF action when the resource has a PDF attachment. It does not require an HTML attachment. Talk with our team opens the existing contact page with the campaign tags preserved. Resource IDs are not forwarded to contact or catalog links.

Only the ID is sent to the existing resource detail service; campaign tags stay on the browser URL. Missing, empty, repeated or overlong IDs show the existing missing-resource state. API failures offer retry. Publication visibility remains enforced by the existing backend and service.

Before sending, use the deployed Web2.0 hostname, verify the resource is published in that environment, and check the direct link and PDF in a signed-out browser. These changes alone do not deploy the website or record analytics events.
