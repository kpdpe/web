import { donorIdentity, matchesDonation, paymentStatus } from './campaign-additional-information';
import {
  additionalInformationLoadError,
  additionalInformationCsv,
  displayAnswer,
  DonationInformation,
} from './campaign-additional-information';

describe('campaign additional information export', () => {
  const row: DonationInformation = {
    account_id: 'org-1',
    campaign_id: 'campaign-1',
    transaction_id: 'transaction-1',
    configuration_version: 'historical-version',
    status: 'success',
    additional_info: [
      { datafield_id: 'field-1', label: 'Original question', type: 'Text', item_data: '' },
    ],
  };
  it.each(['=SUM(1,2)', '+cmd', '-cmd', '@cmd', '\t=cmd', '  =cmd'])(
    'neutralizes formula payload %s',
    (value) => {
      const csv = additionalInformationCsv([
        { ...row, additional_info: [{ ...row.additional_info[0], item_data: value }] },
      ]);
      expect(csv).toContain('"\'' + value + '"');
      expect(csv).toContain('"historical-version","field-1","Original question"');
    },
  );
  it('quotes embedded delimiters without changing ordinary answers', () => {
    expect(
      additionalInformationCsv([
        {
          ...row,
          additional_info: [{ ...row.additional_info[0], item_data: 'A "quoted", answer' }],
        },
      ]),
    ).toContain('"A ""quoted"", answer"');
  });
  it('renders structured answers without dropping historical plain text', () => {
    expect(
      displayAnswer({
        ...row.additional_info[0],
        type: 'MultipleChoice',
        item_data: '["One","Two"]',
      }),
    ).toBe('One, Two');
    expect(
      displayAnswer({ ...row.additional_info[0], type: 'Address', item_data: 'Legacy address' }),
    ).toBe('Legacy address');
  });
});
describe('additional information load errors', () => {
  it('distinguishes a missing API route from a permission failure', () => {
    expect(additionalInformationLoadError(403, 'Missing Authentication Token')).toContain(
      'API route',
    );
    expect(additionalInformationLoadError(404)).toContain('API route');
    expect(additionalInformationLoadError(403, 'Forbidden')).toContain('reporting access');
  });
  it('does not blame permissions for expired sessions, connection failures, or server errors', () => {
    expect(additionalInformationLoadError(401)).toContain('session has expired');
    expect(additionalInformationLoadError(0)).toContain('connection');
    expect(additionalInformationLoadError(500)).toContain('reporting service');
    expect(additionalInformationLoadError(400)).toContain('Select the campaign');
    expect(additionalInformationLoadError(429)).toContain('try again');
  });
});

describe('Donor identity and privacy', () => {
  const row = {
    transaction_id: 'FULL-UUID-123',
    campaign_id: 'campaign',
    account_id: 'account',
    status: 'success',
    configuration_version: 'v1',
    additional_info: [],
  };
  it('uses name, email and safe missing-data fallbacks', () => {
    expect(
      donorIdentity({ ...row, donor_name: 'John Smith', donor_email: 'john@example.com' }),
    ).toEqual({ primary: 'John Smith', email: 'john@example.com' });
    expect(donorIdentity({ ...row, donor_name: 'John' }).primary).toBe('John');
    expect(donorIdentity({ ...row, donor_email: 'john@example.com' }).primary).toBe(
      'john@example.com',
    );
    expect(donorIdentity(row).primary).toBe('Donor information unavailable');
  });
  it('never displays or searches anonymous donor identity', () => {
    const anonymous = {
      ...row,
      donor_name: 'Secret Name',
      donor_email: 'private@example.com',
      is_anonymous: true,
    };
    expect(donorIdentity(anonymous)).toEqual({ primary: 'Anonymous Donor', email: '' });
    expect(matchesDonation(anonymous, 'secret')).toBe(false);
    expect(matchesDonation(anonymous, 'private@')).toBe(false);
    expect(matchesDonation(anonymous, 'full-uuid-123')).toBe(true);
  });
  it('searches full names, name parts, email and the complete transaction ID without case sensitivity', () => {
    const identified = { ...row, donor_name: 'John Smith', donor_email: 'john@example.com' };
    for (const query of ['JOHN', 'smith', 'John Smith', 'JOHN@EXAMPLE.COM', 'full-uuid-123'])
      expect(matchesDonation(identified, query)).toBe(true);
  });
  it('keeps the CSV contract unchanged when donor metadata is added', () => {
    const answered = {
      ...row,
      additional_info: [
        { datafield_id: 'field', label: 'Question', type: 'Text', item_data: 'Answer' },
      ],
    };
    expect(
      additionalInformationCsv([
        { ...answered, donor_name: 'John', donor_email: 'john@example.com', amount: 50 },
      ]),
    ).toBe(additionalInformationCsv([answered]));
  });
  it('renders readable payment states without calling a pending donation paid', () => {
    expect(paymentStatus('success')).toBe('Paid');
    expect(paymentStatus('pending')).toBe('Pending');
    expect(paymentStatus('requires_action')).toBe('Action required');
  });
});
