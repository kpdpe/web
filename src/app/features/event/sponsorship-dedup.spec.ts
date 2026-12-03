import { describe, it, expect } from 'vitest';
import { eventRecommendationValues, uniqueSponsorshipPackages } from './event-recommendation.model';
const sponsor = { name: 'Presenting Sponsor', price: 10000, description: 'Top visibility', benefits: ['Logo'], quantity: 1, included_admissions: 4 };
describe('AI sponsorship duplicates', () => {
  it('removes identical alternate entries without mutating source', () => {
    const rows = [sponsor, { ...sponsor, name: 'Presenting Sponsor (alternate)', display_order: 2 }];
    expect(uniqueSponsorshipPackages(rows)).toEqual([sponsor]);
    expect(rows).toHaveLength(2);
  });
  it('preserves different prices, benefits, quantities and admissions', () => {
    const rows = [sponsor, ...[{ price: 9000 }, { benefits: ['Stage recognition'] }, { quantity: 2 }, { included_admissions: 8 }].map(change => ({ ...sponsor, ...change, name: 'Presenting Sponsor (alternate)' }))];
    expect(uniqueSponsorshipPackages(rows)).toHaveLength(5);
  });
  it('preserves separately identified packages', () => {
    expect(uniqueSponsorshipPackages([{ ...sponsor, id: 'one' }, { ...sponsor, id: 'two' }])).toHaveLength(2);
  });
  it('cleans the working data used for review and publication', () => {
    const source = { result: { recommended_values: { sponsorships: [sponsor, { ...sponsor }] } } };
    expect(eventRecommendationValues(source)['sponsorships']).toEqual([sponsor]);
    expect(source.result.recommended_values.sponsorships).toHaveLength(2);
  });
});
