import { describe, it, expect } from 'vitest';
import { NewuiIndividualPledgeDonationComponent } from './newui-individual-pledge-donation.component';
describe('legacy pledge URLs', () => {
 const url=NewuiIndividualPledgeDonationComponent.prototype.paymentUrl;
 const row={organization_id:'org', donor_contact_id:'donor', donor_pledge_id:'pledge', balance_amount:29};
 it('restores the previous query contract',()=>expect(url(row)).toContain('/pledge?data=10000:org:donor:pledge:29:us&key=&whitelabel=0'));
 it('omits paid or incomplete pledges',()=>{expect(url({...row,balance_amount:0})).toBe('');expect(url({...row,donor_contact_id:''})).toBe('');});
});
