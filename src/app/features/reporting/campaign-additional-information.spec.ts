import { additionalInformationCsv, displayAnswer, DonationInformation } from './campaign-additional-information';

describe('campaign additional information export', () => {
  const row: DonationInformation = {
    account_id: 'org-1', campaign_id: 'campaign-1', transaction_id: 'transaction-1',
    configuration_version: 'historical-version', status: 'success',
    additional_info: [{ datafield_id: 'field-1', label: 'Original question', type: 'Text', item_data: '' }],
  };
  it.each(['=SUM(1,2)', '+cmd', '-cmd', '@cmd', '\t=cmd', '  =cmd'])('neutralizes formula payload %s', value => {
    const csv = additionalInformationCsv([{ ...row, additional_info: [{ ...row.additional_info[0], item_data: value }] }]);
    expect(csv).toContain('"\'' + value + '"');
    expect(csv).toContain('"historical-version","field-1","Original question"');
  });
  it('quotes embedded delimiters without changing ordinary answers', () => {
    expect(additionalInformationCsv([{ ...row, additional_info: [{ ...row.additional_info[0], item_data: 'A "quoted", answer' }] }]))
      .toContain('"A ""quoted"", answer"');
  });
  it('renders structured answers without dropping historical plain text', () => {
    expect(displayAnswer({ ...row.additional_info[0], type: 'MultipleChoice', item_data: '["One","Two"]' })).toBe('One, Two');
    expect(displayAnswer({ ...row.additional_info[0], type: 'Address', item_data: 'Legacy address' })).toBe('Legacy address');
  });
});