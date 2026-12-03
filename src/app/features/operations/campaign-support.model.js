export function validateSupportContext(context, organizationId, recordId, recordType) {
    if (!context?.operator_id || !context.runway || context.organization?.organization_id !== organizationId ||
        (recordId && (context.record?.record_id !== recordId || context.record?.record_type !== recordType ||
            context.record?.organization_id !== organizationId))) {
        throw new Error('The support context changed. Select the organization again.');
    }
    return context;
}
