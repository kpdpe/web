export interface DonorRequestPreset {
  id: string;
  title: string;
  description: string;
  icon: string;
  type?: string;
  label?: string;
  help?: string;
}

export const DONOR_REQUEST_CATALOG: readonly DonorRequestPreset[] = [
  { id: 'gift', title: 'Offer a Thank-You Gift', icon: 'bi-gift', description: 'Offer T-shirts, mugs, tote bags, or other gifts. Collect size and shipping details only when needed.' },
  { id: 'monthly', title: 'Monthly Giving', icon: 'bi-arrow-repeat', description: 'Offer predefined recurring donation amounts. Manage these in Giving Options.' },
  { id: 'address', title: 'Mailing Address', icon: 'bi-geo-alt-fill', description: 'Collect a mailing or shipping address.', type: 'Address', label: 'Mailing address' },
  { id: 'phone', title: 'Phone Number', icon: 'bi-telephone-fill', description: 'Ask donors for a contact number.', type: 'Phone', label: 'Phone number', help: 'A contact number for this gift. This does not provide SMS marketing consent.' },
  { id: 'referral', title: 'How Did You Hear About Us?', icon: 'bi-chat-dots-fill', description: 'Understand how supporters found your campaign.', type: 'List', label: 'How did you hear about us?' },
  { id: 'comments', title: 'Comments & Dedications', icon: 'bi-heart', description: 'Collect a message, special request, or honor/memory information.', type: 'LongText', label: 'Comments or dedication' },
  { id: 'volunteer', title: 'Volunteer Interest', icon: 'bi-person-fill', description: 'Ask whether supporters are interested in volunteering.', type: 'Boolean', label: 'Are you interested in volunteering?', help: 'This records your interest only; it does not enroll you in a volunteer program.' },
  { id: 'employer', title: 'Employer Matching', icon: 'bi-people-fill', description: 'Ask whether a donor’s employer may match their gift.', type: 'Boolean', label: 'Does your employer offer matching gifts?', help: 'Your answer does not verify matching eligibility.' },
  { id: 'custom', title: 'Custom Question', icon: 'bi-card-text', description: 'Create your own question using text, dropdowns, checkboxes, and more.' },
];
