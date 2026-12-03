import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting,HttpTestingController } from '@angular/common/http/testing';
import { normalizeAuthSession } from './auth-session.service';
import { EventService } from '../../features/event/event.service';
import { StoreService } from '../../features/store/store.service';
import { ClassService } from '../../features/class/class.service';
import { RaffleService } from '../../features/raffle/raffle.service';
import { AuctionService } from '../../features/auction/auction.service';
describe('Organization channel request contracts',()=>{
 beforeEach(()=>TestBed.configureTestingModule({providers:[provideHttpClient(),provideHttpClientTesting()]}));
 afterEach(()=>TestBed.inject(HttpTestingController).verify());
 const org=()=>normalizeAuthSession({token:'t',account_type:'organization',AccountID:'org-A'})!.organizationId;
 it('Event list/get/create/update/delete preserve organization and actor semantics',()=>{
  const api=TestBed.inject(EventService),http=TestBed.inject(HttpTestingController);const id=org();
  const body={account_id:'staff-A',owner_account_id:id,organization_id:id};
  const check=(method:string,path:string,hasBody=false)=>{const req=http.expectOne(r=>r.method===method&&r.url.endsWith(path));if(hasBody)expect(req.request.body).toEqual(body);req.flush({});};
  api.getOrganizationEvents(id).subscribe();check('GET','/organization/org-A/tickets');
  api.getOrganizationEventDetails(id,'item-1').subscribe();check('GET','/organization/org-A/tickets/item-1');
  api.saveOrganizationEvent(body).subscribe();check('POST','/ticket/event',true);
  api.updateOrganizationEvent('item-1',body).subscribe();check('PUT','/ticket/event/item-1',true);
  api.deleteOrganizationEvent('item-1').subscribe();check('DELETE','/ticket/event/item-1');
 });
 it('Store list/get/create/update/delete preserve organization and actor semantics',()=>{
  const api=TestBed.inject(StoreService),http=TestBed.inject(HttpTestingController);const id=org();
  const body={account_id:'staff-A',owner_account_id:id,organization_id:id};
  const check=(method:string,path:string,hasBody=false)=>{const req=http.expectOne(r=>r.method===method&&r.url.endsWith(path));if(hasBody)expect(req.request.body).toEqual(body);req.flush({});};
  api.getOrganizationStores(id).subscribe();check('GET','/organization/org-A/stores');
  api.getOrganizationStoreDetails(id,'item-1').subscribe();check('GET','/organization/org-A/stores/item-1');
  api.saveOrganizationStore(body).subscribe();check('POST','/store',true);
  api.updateOrganizationStore('item-1',body).subscribe();check('PUT','/store/item-1',true);
  api.deleteOrganizationStore('item-1').subscribe();check('DELETE','/store/item-1');
 });
 it('Class list/get/create/update/delete preserve organization and actor semantics',()=>{
  const api=TestBed.inject(ClassService),http=TestBed.inject(HttpTestingController);const id=org();
  const body={account_id:'staff-A',owner_account_id:id,organization_id:id};
  const check=(method:string,path:string,hasBody=false)=>{const req=http.expectOne(r=>r.method===method&&r.url.endsWith(path));if(hasBody)expect(req.request.body).toEqual(body);req.flush({});};
  api.getOrganizationClasses(id).subscribe();check('GET','/organization/org-A/classes');
  api.getOrganizationClassDetails(id,'item-1').subscribe();check('GET','/organization/org-A/classes/item-1');
  api.saveOrganizationClass(id,body).subscribe();check('POST','/organization/org-A/classes',true);
  api.updateOrganizationClass(id,'item-1',body).subscribe();check('PUT','/organization/org-A/classes/item-1',true);
  api.deleteOrganizationClass(id,'item-1').subscribe();check('DELETE','/organization/org-A/classes/item-1');
 });
 it('Raffle list/get/create/update/delete preserve organization and actor semantics',()=>{
  const api=TestBed.inject(RaffleService),http=TestBed.inject(HttpTestingController);const id=org();
  const body={account_id:'staff-A',owner_account_id:id,organization_id:id};
  const check=(method:string,path:string,hasBody=false)=>{const req=http.expectOne(r=>r.method===method&&r.url.endsWith(path));if(hasBody)expect(req.request.body).toEqual(body);req.flush({});};
  api.getOrganizationRaffles(id).subscribe();check('GET','/organization/org-A/raffles');
  api.getOrganizationRaffleDetails(id,'item-1').subscribe();check('GET','/organization/org-A/raffles/item-1');
  api.saveOrganizationRaffle(id,body).subscribe();check('POST','/organization/org-A/raffles',true);
  api.updateOrganizationRaffle(id,'item-1',body).subscribe();check('PUT','/organization/org-A/raffles/item-1',true);
  api.deleteOrganizationRaffle(id,'item-1').subscribe();check('DELETE','/organization/org-A/raffles/item-1');
 });
 it('Auction list/get/create/update/delete preserve organization and actor semantics',()=>{
  const api=TestBed.inject(AuctionService),http=TestBed.inject(HttpTestingController);const id=org();
  const body={account_id:'staff-A',owner_account_id:id,organization_id:id};
  const check=(method:string,path:string,hasBody=false)=>{const req=http.expectOne(r=>r.method===method&&r.url.endsWith(path));if(hasBody)expect(req.request.body).toEqual(body);req.flush({});};
  api.getOrganizationAuctions(id).subscribe();check('GET','/organization/org-A/auctions/all');
  api.getOrganizationAuctionDetails(id,'item-1').subscribe();check('GET','/organization/org-A/auctions/item-1');
  api.saveOrganizationAuction(id,body).subscribe();check('POST','/organization/org-A/auctions',true);
  api.updateOrganizationAuction(id,'item-1',body).subscribe();check('PUT','/organization/org-A/auctions/item-1',true);
  api.deleteOrganizationAuction(id,'item-1').subscribe();check('DELETE','/organization/org-A/auctions/item-1');
 });
});
