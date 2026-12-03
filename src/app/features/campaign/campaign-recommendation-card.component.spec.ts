vi.mock('@syncfusion/ej2-angular-buttons', () => ({
  ButtonModule: class {},
  ButtonComponent: class {},
}));
import { CurrencyPipe } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { CampaignRecommendationCardComponent } from './campaign-recommendation-card.component';
import { campaignTiers, campaignGivingLabel } from './campaign-recommendation-display';

describe('Shared Campaign recommendation card', () => {
  const campaign = {
    name: 'Amazon Night Exploration Fund',
    story: 'A campaign story.',
    donation_tiers: [
      { amount: 25, frequency: 'one_time', description: 'Provides portable lighting' },
      { amount: 5, frequency: 'monthly', description: 'Supplies batteries' },
    ],
  };
  it('renders the story and both giving columns and delegates edits to the owner', () => {
    TestBed.overrideComponent(CampaignRecommendationCardComponent, {
      set: { imports: [CurrencyPipe] },
    });
    const fixture = TestBed.createComponent(CampaignRecommendationCardComponent);
    fixture.componentRef.setInput('campaign', campaign);
    fixture.componentRef.setInput('isDraft', true);
    fixture.detectChanges();
    const text = fixture.nativeElement.textContent;
    expect(text).toContain('Campaign Story');
    expect(text).toContain('A campaign story.');
    expect(text).toContain('Monthly Giving');
    expect(text).toContain('Provides portable lighting');
    const edit = vi.spyOn(fixture.componentInstance.editDetails, 'emit');
    fixture.nativeElement.querySelector('[aria-label="Edit campaign details"]').click();
    expect(edit).toHaveBeenCalledTimes(1);
    fixture.componentRef.setInput('busy', true);
    fixture.detectChanges();
    expect(
      fixture.nativeElement.querySelector('[aria-label="Edit campaign details"]').disabled,
    ).toBe(true);
  });
  it('uses the same frequency normalization and label in both workflows', () => {
    expect(campaignGivingLabel(campaign)).toBe('One-Time + Monthly Giving');
    expect(campaignTiers(campaign, 'onetime')).toHaveLength(1);
    expect(campaignTiers(campaign, 'monthly')).toHaveLength(1);
  });
});

it('shows the saved Campaign story ahead of a stale AI summary', () => {
  TestBed.overrideComponent(CampaignRecommendationCardComponent, { set: { imports: [CurrencyPipe] } });
  const fixture = TestBed.createComponent(CampaignRecommendationCardComponent);
  fixture.componentRef.setInput('campaign', { name: 'Edited', story: 'Saved story', description: 'Saved description', recommendation: 'Old goal and date' });
  fixture.detectChanges();
  expect(fixture.nativeElement.textContent).toContain('Saved story');
  expect(fixture.nativeElement.textContent).not.toContain('Old goal and date');
});