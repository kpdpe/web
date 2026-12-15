import { TestBed } from '@angular/core/testing';
import { Subject, of, throwError } from 'rxjs';
import { vi } from 'vitest';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { AssetDownloadService } from '../../shared/downloads/asset-download.service';
import { MyAccountService } from '../my-account/my-account.service';
import { StoreService } from './store.service';
import { StorePodPublisherComponent } from './store-pod-publisher.component';
import { PodProduct, PodPreview } from './store-pod-publishing';

// Exercise the publisher state machine independently of Syncfusion's browser controls.
vi.mock('@syncfusion/ej2-angular-inputs', () => ({ TextBoxModule: class {}, TextBoxComponent: class {}, UploaderModule: class {}, UploaderComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-buttons', () => ({ ButtonModule: class {}, ButtonComponent: class {}, ButtonDirective: class {} }));

vi.mock('@syncfusion/ej2-angular-dropdowns', () => ({ DropDownListModule: class {}, DropDownListComponent: class {} }));

describe('Store logo actions', () => {
  let publisher: StorePodPublisherComponent;
  const session = { accountId: 'org', organizationId: 'org', accountType: 'organization' };
  const logo = 'https://example.org/logo.png';
  const getProfile = vi.fn();
  const updateProfile = vi.fn();
  const fetchBlob = vi.fn();
  const art = {base64:'png', name:'custom.png', preview:'image', width:2400, height:720};
  const base: PodProduct = { template_id:'mug', name:'Mug', image_url:'', minimum_width:2400, minimum_height:720,
    placement:'default', availability:'available', unavailable_reason:'', variants:[{variant_id:'M', name:'Medium',size:'M',color:'White'}] };
  beforeEach(() => {
    vi.stubGlobal('Image', class {
      naturalWidth = 2400;
      naturalHeight = 720;
      onload?: () => void;
      set src(_value:string) { this.onload?.(); }
    });
    vi.resetAllMocks();
    TestBed.configureTestingModule({ providers: [
      { provide: AuthSessionService, useValue: { session: () => session } },
      { provide: StoreService, useValue: {} },
      { provide: MyAccountService, useValue: { getProfile, updateProfile } },
      { provide: AssetDownloadService, useValue: { fetchBlob } },
    ] });
    publisher = TestBed.runInInjectionContext(() => new StorePodPublisherComponent());
    publisher.product.set(base);
    fetchBlob.mockReturnValue(of(new Blob(['png'], { type: 'image/png' })));
    vi.stubGlobal('createImageBitmap', vi.fn().mockResolvedValue({ width: 1434, height: 1434, close() {} }));
    updateProfile.mockReturnValue(of({}));
  });
  afterEach(() => { vi.unstubAllGlobals(); TestBed.resetTestingModule(); });

  it('preselects a single option and allows clearing it', () => {
    const mug = { ...base, template_id: 'mug', variants: [{ variant_id: 'white' }] } as PodProduct;
    const shirt = { template_id: 'shirt', variants: [{ variant_id: 'S' }, { variant_id: 'M' }] } as PodProduct;
    const getPodProduct = vi.fn().mockReturnValueOnce(of(mug)).mockReturnValueOnce(of(shirt));
    Object.assign(TestBed.inject(StoreService), { getPodProduct });
    vi.spyOn(publisher, 'checkLogo').mockResolvedValue();

    publisher.product.set(null);
    publisher.selectProduct('mug');
    expect(publisher.selectedVariantIds()).toEqual(['white']);
    publisher.chooseVariant(mug.variants[0]);
    expect(publisher.selectedVariantIds()).toEqual([]);
    publisher.chooseVariant(mug.variants[0]);
    expect(publisher.selectedVariantIds()).toEqual(['white']);
    expect(publisher.variantId()).toBe('white');
    expect(publisher.previewBlocker()).toContain('artwork');
    publisher.custom.set(art);
    expect(publisher.canGeneratePreview()).toBe(true);
    publisher.selectProduct('shirt');
    expect(publisher.selectedVariantIds()).toEqual([]);
    expect(publisher.previewBlocker()).toContain('Select at least one');
    publisher.chooseVariant(shirt.variants[1]);
    expect(publisher.selectedVariantIds()).toEqual(['M']);
    publisher.chooseVariant(shirt.variants[1]);
    expect(publisher.selectedVariantIds()).toEqual([]);
  });

  it('requests standard logo dimensions and rechecks the generated file before use', async () => {
    getProfile.mockReturnValueOnce(of({ logo_image_url: logo }))
      .mockReturnValue(of({ logo_image_url: logo, enhanced_logo_url: logo + '?hi' }));
    await publisher.checkLogo();
    expect(publisher.logoAction()).toBe('generate');
    vi.mocked(createImageBitmap).mockResolvedValue({ width: 2400, height: 2400, close() {} } as ImageBitmap);
    await publisher.generateLogo();
    expect(updateProfile).toHaveBeenCalledWith(session, {
      generate_print_logo: true, logo_min_width: 2400, logo_min_height: 2400,
    });
    expect(publisher.logoAction()).toBe('use');
  });

  it('adds a missing profile logo without sending unrelated profile changes', async () => {
    getProfile.mockReturnValueOnce(of({ logo_image_url: '' })).mockReturnValue(of({ logo_image_url: logo }));
    await publisher.checkLogo();
    expect(publisher.logoAction()).toBe('upload');
    await publisher.generateLogo(new File(['png'], 'new.png', { type: 'image/png' }));
    expect(updateProfile).toHaveBeenCalledWith(session, {
      generate_print_logo: true, logo_image: 'cG5n', logo_min_width: 2400, logo_min_height: 2400,
    });
  });

  it('prefers usable manual print artwork', async () => {
    getProfile.mockReturnValue(of({ print_logo_image_url: logo, enhanced_logo_url: logo + '?hi' }));
    vi.mocked(createImageBitmap).mockResolvedValue({ width: 2400, height: 720, close() {} } as ImageBitmap);
    await publisher.checkLogo();
    expect(publisher.logoAction()).toBe('use');
    expect(fetchBlob).toHaveBeenCalledExactlyOnceWith(logo);
  });

  it('does not treat a failed profile lookup as a missing logo', async () => {
    getProfile.mockReturnValue(throwError(() => new Error()));
    await publisher.checkLogo();
    expect(publisher.logoAction()).toBe('retry');
  });
  const setupPricing = () => {
    publisher.autoPrice = true;
    publisher.selectedVariantIds.set(['M']);
    publisher.templateId.set('mug');
    publisher.setEstimateDestination('CA', '92677');
    publisher.recommendedPrice.subscribe(price => publisher.sellingPrice = price);
  };
  const estimate = () => ({ quote_id: 'quote', currency: 'USD', selling_price: 28.55, platform_fee: .57,
    processing_fee: .93, payer_cover_available: false, expires_at: new Date(Date.now() + 60000).toISOString(),
    variants: [{ variant_id: 'M', fulfillment_cost: 9.69, shipping_cost: 8.79, estimated_proceeds: 8.57 }] });

  it('defaults to 30% and rejects quotes when the target changes', async () => {
    setupPricing();
    const getPodQuote = vi.fn(() => of(estimate()));
    Object.assign(TestBed.inject(StoreService), { getPodQuote });
    await publisher.estimateProceeds();
    expect(getPodQuote).toHaveBeenCalledWith(expect.objectContaining({target_margin_percent:30, country_code:'US', state_code:'CA'}));
    expect(publisher.sellingPrice).toBe(28.55);
    expect(publisher.quoteCurrent()).toBe(true);
    publisher.setCustomMargin('32.5');
    expect(publisher.quoteCurrent()).toBe(false);
    await publisher.estimateProceeds();
    expect(publisher.estimateError()).toContain('incomplete');
    publisher.setCustomMargin('100');
    expect(publisher.pricingKey()).toBe('');
    publisher.setCustomMargin('-5');
    expect(publisher.pricingKey()).toBe('');
  });

  it('leaves a manual price intact and shows a loss on the most expensive variant', async () => {
    setupPricing();
    publisher.marginMode.set(false);
    publisher.sellingPrice = 28.55;
    publisher.selectedVariantIds.set(['M','L']);
    const quote = estimate();
    quote.variants.push({ variant_id:'L', fulfillment_cost:25, shipping_cost:3, estimated_proceeds:-.95 });
    const getPodQuote = vi.fn(() => of(quote));
    Object.assign(TestBed.inject(StoreService), {getPodQuote});
    await publisher.estimateProceeds();
    expect(getPodQuote).toHaveBeenCalledWith(expect.objectContaining({selling_price:28.55}));
    expect(publisher.hasNegativeProceeds()).toBe(true);
    expect(publisher.marginLabel(quote)).toBe('-3.33%');
    publisher.sellingPrice = 30;
    expect(publisher.quoteCurrent()).toBe(false);
  });

  it('ignores stale destination results and preserves leading zero ZIP codes', async () => {
    setupPricing();
    const pending = new Subject<ReturnType<typeof estimate>>();
    Object.assign(TestBed.inject(StoreService), {getPodQuote: () => pending});
    const request = publisher.estimateProceeds();
    vi.stubGlobal('fetch', vi.fn(async () => ({ok:true, json:async () => ({'02108':['Boston','MA']})})));
    await publisher.lookupZip('02108-1234');
    pending.next(estimate());
    await request;
    expect(publisher.quote()).toBeNull();
    expect(publisher.estimateState()).toBe('MA');
    expect(publisher.estimatePostalCode()).toBe('02108-1234');
    await publisher.lookupZip('00000');
    expect(publisher.needsState()).toBe(true);
    expect(publisher.estimateState()).toBe('');
  });

  it('places preview and estimate errors with the relevant actions', async () => {
    setupPricing();
    Object.assign(TestBed.inject(StoreService), {getPodQuote: () => throwError(() => ({status:503}))});
    await publisher.estimateProceeds();
    expect(publisher.estimateError()).toContain('estimate proceeds');
    publisher.custom.set(art);
    await publisher.generatePreview();
    expect(publisher.feedbackAt()).toBe('preview');
    expect(publisher.error()).toBeTruthy();
    publisher.removeArtwork();
    expect(publisher.error()).toBe('');
  });
  it('filters without dropping selections, skips unavailable IDs and never silently truncates a bulk selection', () => {
    const variants = Array.from({length: 23}, (_, i) => ({ variant_id: String(i), name: 'Shirt ' + i, size: 'S' + i, color: i < 10 ? 'Navy' : 'White', available: i !== 22 }));
    publisher.product.set({ ...base, variants });
    publisher.chooseVariant(variants[22]);
    publisher.applyOptions(publisher.matchingIds());
    expect(publisher.selectedVariantIds()).toEqual([]);
    publisher.color.set('Navy');
    publisher.applyOptions(publisher.matchingIds());
    publisher.color.set('White');
    expect(publisher.selectedVariantIds()).toHaveLength(10);
    publisher.size.set('S15');
    expect(publisher.visibleVariants()).toEqual([variants[15]]);
    publisher.size.set('');
    publisher.variantQuery.set('S15');
    publisher.applyOptions(publisher.matchingIds());
    expect(publisher.selectedVariantIds()).toHaveLength(11);
    publisher.applyOptions(variants.slice(0, 20).map(v => v.variant_id));
    publisher.chooseVariant(variants[20]);
    expect(publisher.selectedVariantIds()).toHaveLength(20);
    publisher.chooseVariant(variants[0]);
    expect(publisher.selectedVariantIds()).toHaveLength(19);
    publisher.applyOptions([]);
    expect(publisher.selectedVariantIds()).toEqual([]);
  });

  it('uses sizes for a single-color mug and keeps ambiguous names distinct', () => {
    const variants = ['11 oz', '15 oz'].map(size => ({ variant_id: size, name: 'Glossy mug ' + size, size, color: 'White' }));
    publisher.product.set({ ...base, variants });
    expect([...publisher.labels().values()]).toEqual(['11 oz', '15 oz']);
    publisher.product.set({ ...base, variants: variants.map(v => ({...v, size:'One size'})) });
    expect([...publisher.labels().values()]).toEqual(variants.map(v => v.name));
  });

  it('defaults to a valid logo and retains independent uploaded artwork', async () => {
    getProfile.mockReturnValue(of({logo_image_url:logo}));
    vi.mocked(createImageBitmap).mockResolvedValue({width: 2400, height: 720, close() {}} as ImageBitmap);
    await publisher.checkLogo();
    expect(publisher.source()).toBe('logo');
    expect(publisher.artworkPreview()).toContain('data:image/png');
    publisher.chooseSource('custom');
    await publisher.selectArtwork(new File(['design'], 'design.png', {type:'image/png'}));
    expect(publisher.exportEditorDraft().artwork).toBe(btoa('design'));
    publisher.chooseSource('logo');
    expect(publisher.exportEditorDraft().artwork).toBe(btoa('png'));
    publisher.chooseSource('custom');
    expect(publisher.activeArtwork()?.name).toBe('design.png');
    await publisher.selectArtwork(new File(['next'], 'next.png', {type:'image/png'}));
    expect(publisher.activeArtwork()?.name).toBe('next.png');
    publisher.removeArtwork();
    expect(publisher.activeArtwork()).toBeNull();
    expect(publisher.logo()?.base64).toBe(btoa('png'));
    expect(updateProfile).not.toHaveBeenCalled();
  });

  it('discards late validation and keeps a custom upload when logo lookup completes', async () => {
    const file = new File(['custom'], 'custom.png', {type:'image/png'});
    const stale = publisher.selectArtwork(file);
    publisher.removeArtwork();
    await stale;
    expect(publisher.custom()).toBeNull();
    await publisher.selectArtwork(file);
    getProfile.mockReturnValue(of({logo_image_url:logo}));
    vi.mocked(createImageBitmap).mockResolvedValue({width:2400,height:720,close(){}} as ImageBitmap);
    await publisher.checkLogo();
    expect(publisher.source()).toBe('custom');
    expect(publisher.artworkPreview()).toContain(btoa('custom'));
  });

  it('retains saved source and artwork on draft restore', async () => {
    publisher.editorDraft = { templateId:'mug', variantId:'M', artworkSource:'logo', artwork:btoa('saved') };
    Object.assign(TestBed.inject(StoreService), {getPodProduct: () => of(base)});
    publisher.product.set(null);
    publisher.selectProduct('mug');
    await vi.waitFor(() => expect(publisher.logo()?.base64).toBe(btoa('saved')));
    expect(publisher.source()).toBe('logo');
    expect(getProfile).not.toHaveBeenCalled();
  });

  it('retries only the artwork upload and scopes preview failures to the correct step', async () => {
    publisher.templateId.set('mug');
    publisher.selectedVariantIds.set(['M']);
    publisher.custom.set(art);
    const unavailable = throwError(() => ({ status: 503, error: {error: 'Publishing is temporarily unavailable.'} }));
    const upload = vi.fn().mockReturnValueOnce(unavailable).mockReturnValue(of({artwork_id:'key'}));
    const preview = vi.fn(() => unavailable);
    Object.assign(TestBed.inject(StoreService), {uploadPodArtwork:upload, createPodPreview:preview});
    await publisher.generatePreview();
    expect(upload).toHaveBeenCalledTimes(2);
    expect(preview).toHaveBeenCalledOnce();
    expect(publisher.error()).toContain('Could not generate the preview');
    expect(publisher.activeArtwork()).toEqual(art);
  });

  it('blocks duplicate preview requests, ignores incomplete images and invalidates changed designs', async () => {
    publisher.templateId.set('mug');
    publisher.selectedVariantIds.set(['M']);
    publisher.custom.set(art);
    const request = new Subject<PodPreview>();
    const generate = vi.fn(() => request);
    Object.assign(TestBed.inject(StoreService), { uploadPodArtwork: () => of({artwork_id:'key'}), createPodPreview: generate });
    const run = publisher.generatePreview();
    await publisher.generatePreview();
    await vi.waitFor(() => expect(generate).toHaveBeenCalledOnce());
    expect(publisher.selectedVariantIds()).toEqual(['M']);
    expect(publisher.activeArtwork()).toEqual(art);
    request.next({preview_id:'a'.repeat(64),status:'generated',images:['https://example.org/1.png'],poll_after_seconds:10});
    await run;
    expect(publisher.preview()?.status).toBe('generated');
    publisher.applyOptions([]);
    expect(publisher.preview()).toBeNull();
    expect(publisher.outdated()).toBe(true);
    publisher.applyOptions(['M']);
    const failed = publisher.generatePreview();
    await Promise.resolve();
    request.next({preview_id:'a'.repeat(64),status:'failed',images:['https://example.org/partial.png'],poll_after_seconds:10});
    await failed;
    expect(publisher.canPublish()).toBe(false);
    expect(publisher.error()).toBeTruthy();
  });
});
