import { of } from 'rxjs';
import { MyAccountService } from './my-account.service';
import { ApiClientService } from '../../core/api/api-client.service';
import { AuthSession } from '../../core/auth/auth-session.service';

describe('Saved profile image shared with the account header', () => {
  it('publishes the persisted contact image when the profile is reloaded after save', () => {
    const session = { accountId: 'org-account', organizationId: 'org-1', accountType: 'organization' } as AuthSession;
    const api = {
      put: vi.fn(() => of({})),
      get: vi.fn(() => of({
        image_url: '/organization-logo.png',
        care_ofs: [{ image_url: '/saved-contact-photo.png' }],
      })),
    };
    const service = new MyAccountService(api as unknown as ApiClientService);
    const profile = { care_ofs: [{ image: 'encoded-photo', image_url: 'encoded-photo' }] };
    service.updateProfile(session, profile).subscribe();
    expect(api.put).toHaveBeenCalledWith('/organization/org-1/profile', {
      organization_id: 'org-1', organization_profile: profile,
    });
    service.getProfile(session).subscribe();
    expect(service.profileImage()).toEqual({ accountId: 'org-account', url: '/saved-contact-photo.png' });
  });
});

it('loads and saves staff profiles using the staff account ID', () => {
  const session = { accountId: 'staff-1', organizationId: 'org-1', accountType: 'staff' } as AuthSession;
  const api = { get: vi.fn(() => of({ image_url: '/staff.png' })), put: vi.fn(() => of({})) };
  const service = new MyAccountService(api as unknown as ApiClientService);
  service.getProfile(session).subscribe();
  service.updateProfile(session, { first_name: 'Staff' }).subscribe();
  expect(api.get).toHaveBeenCalledWith('/user/staff-1/profile');
  expect(api.put).toHaveBeenCalledWith('/user/staff-1/profile', { account_id: 'staff-1', profile: { first_name: 'Staff' } });
  expect(service.profileImage()).toEqual({ accountId: 'staff-1', url: '/staff.png' });
});
