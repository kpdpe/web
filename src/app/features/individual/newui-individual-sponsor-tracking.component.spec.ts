import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { describe, it, expect, vi } from 'vitest';
import { NewuiIndividualSponsorTrackingComponent } from './newui-individual-sponsor-tracking.component';
import { MyAccountService } from '../my-account/my-account.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';

describe('My Motivation', () => {
  it('loads saved profile values, rejects whitespace and saves explicit image removal', () => {
    const profile = {
      getProfile: vi.fn(() => of({ bio: 'Saved motivation', bio_image_url: 'https://example.com/bio.png' })),
      updateProfile: vi.fn(() => of({ success: true })),
    };
    const router = { navigate: vi.fn() };
    TestBed.configureTestingModule({ providers: [
      { provide: MyAccountService, useValue: profile },
      { provide: AuthSessionService, useValue: { session: () => ({ accountId: 'donor' }) } },
      { provide: Router, useValue: router },
    ] });
    const component = TestBed.runInInjectionContext(() => new NewuiIndividualSponsorTrackingComponent());
    component.ngOnInit();
    expect(component.activeTab()).toBe('motivation');
    expect(component.form.controls.bio.value).toBe('Saved motivation');
    expect(component.preview()).toBe('https://example.com/bio.png');
    component.form.controls.bio.setValue('   ');
    component.save();
    expect(profile.updateProfile).not.toHaveBeenCalled();
    component.form.controls.bio.setValue('Updated motivation');
    component.removeImage();
    component.save();
    expect(profile.updateProfile).toHaveBeenCalledWith({ accountId: 'donor' }, {
      bio: 'Updated motivation', bio_image: null, delete_bio_image: true,
    });
    expect(router.navigate).toHaveBeenCalledWith(['/individualdashboard']);
  });
});
