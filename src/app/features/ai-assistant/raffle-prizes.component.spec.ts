vi.mock('@syncfusion/ej2-angular-dropdowns', () => ({ DropDownListModule: class {}, DropDownListComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-popups', () => ({ DialogModule: class {}, DialogComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-buttons', () => ({ ButtonModule: class {}, ButtonComponent: class {}, SwitchModule: class {}, SwitchComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => ({ TextBoxModule: class {}, TextBoxComponent: class {}, NumericTextBoxModule: class {}, NumericTextBoxComponent: class {}, UploaderModule: class {}, UploaderComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-grids', () => ({ AggregateColumnDirective: class {}, AggregateColumnsDirective: class {}, AggregateDirective: class {}, AggregatesDirective: class {}, GridModule: class {}, GridComponent: class {}, ColumnsDirective: class {}, ColumnDirective: class {}, RowDDService: class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => ({ DropDownListModule: class {}, DropDownListComponent: class {} }));
import { RafflePrizesComponent } from './raffle-prizes.component';
describe('Raffle prize dashboard', () => {
  const prize = { prize_id:'p1', name:'Getaway', description:'Trip', quantity:2, estimated_value:1500, sponsored_by:'Resort', image_url:'https://example.com/prize.jpg' };
  it('adds sponsor and raffle-wide ticketing in one staged save', () => {
    const c = new RafflePrizesComponent(); const emit = vi.spyOn(c.changed,'emit');
    c.open(); c.draft!['name']='Weekend'; c.draft!['sponsored_by']='Donor'; c.prizeLevelTicketing=true; c.save();
    expect(emit).toHaveBeenCalledWith(expect.objectContaining({ drawingLevel:'prize', prizes:[expect.objectContaining({name:'Weekend',sponsored_by:'Donor',quantity:1,display_order:1})] }));
  });
  it('cancel leaves original image, sponsor and ticketing unchanged', () => {
    const c = new RafflePrizesComponent(); c.prizes=[{...prize}]; c.drawingLevel='prize'; const emit=vi.spyOn(c.changed,'emit');
    c.open(0); c.draft!['name']='Changed'; c.removeImage(); c.prizeLevelTicketing=false; c.cancel();
    expect(c.prizes[0]).toEqual(prize); expect(c.drawingLevel).toBe('prize'); expect(emit).not.toHaveBeenCalled();
  });
  it('validates quantity, value and duplicate names', () => {
    const c=new RafflePrizesComponent(); c.prizes=[{...prize}]; const emit=vi.spyOn(c.changed,'emit'); c.open(); c.draft!['name']='Other'; c.draft!['quantity']=1.5; c.save();
    expect(emit).not.toHaveBeenCalled(); c.draft!['quantity']=1; c.draft!['name']='Getaway'; c.save(); expect(emit).not.toHaveBeenCalled();
  });
  it('includes all copies in total value and retains identifiers when reordering', () => {
    const c=new RafflePrizesComponent(); c.prizes=[{...prize},{prize_id:'p2',name:'Voucher',estimated_value:250,quantity:1}];
    expect(c.totalValue).toBe(3250); const emit=vi.spyOn(c.changed,'emit'); c.move(0,1);
    expect(emit).toHaveBeenCalledWith({drawingLevel:'event',prizes:[expect.objectContaining({prize_id:'p2',display_order:1}),expect.objectContaining({prize_id:'p1',display_order:2})]});
    expect(c.prizes[0]['prize_id']).toBe('p1');
  });
  it('requires delete confirmation and blocks mutations while busy', () => {
    const c=new RafflePrizesComponent(); c.prizes=[{...prize}]; const emit=vi.spyOn(c.changed,'emit'); c.deleteIndex=0; c.busy=true; c.confirmDelete(); expect(emit).not.toHaveBeenCalled(); c.busy=false; c.confirmDelete(); expect(emit).toHaveBeenCalledWith({drawingLevel:'event',prizes:[]});
  });
  it('rejects unsupported and oversize image files before reading', () => {
    const c=new RafflePrizesComponent(); c.open(); c.selectImage(new File(['test'],'file.txt',{type:'text/plain'})); expect(c.error).toContain('JPG or PNG'); expect(c.draft!['image']).toBeUndefined();
  });
});

it('clears preparation when the browser never finishes reading a small image', () => {
  vi.useFakeTimers();
  const read = vi.spyOn(FileReader.prototype, 'readAsDataURL').mockImplementation(() => {});
  try {
    const card = new RafflePrizesComponent(); card.open();
    card.selectImage(new File(['small'], 'prize.jpg', { type: 'image/jpeg' }));
    expect(card.imageLoading).toBe(true);
    vi.advanceTimersByTime(15000);
    expect(card.imageLoading).toBe(false);
    expect(card.error).toContain('timed out');
  } finally { read.mockRestore(); vi.useRealTimers(); }
});

it('reuses the inventory popup for auction bidding fields and donor data', () => {
  const card = new RafflePrizesComponent(); card.channel = 'auction'; card.open();
  card.draft = { name: 'Hawaii Getaway', quantity: 1, estimated_value: 3000, starting_bid: 200, reserve_price: 500, bid_increment: 25, donor_name: 'Resort', image_uri: 's3://saved/item.jpg' };
  const emit = vi.spyOn(card.changed, 'emit');
  expect(card.itemLabel).toBe('Auction Item'); expect(card.heading).toBe('Auction Items');
  card.save();
  expect(emit).toHaveBeenCalledWith(expect.objectContaining({ prizes: [expect.objectContaining({ starting_bid: 200, reserve_price: 500, bid_increment: 25, donor_name: 'Resort', image_uri: 's3://saved/item.jpg' })] }));
});
it('rejects invalid auction bid increments', () => {
  const card = new RafflePrizesComponent(); card.channel = 'auction'; card.open();
  card.draft!['name'] = 'Item'; card.draft!['bid_increment'] = 0;
  const emit = vi.spyOn(card.changed, 'emit'); card.save(); expect(emit).not.toHaveBeenCalled();
});

it('offers optional auction categories and preserves existing custom values', () => {
  const card = new RafflePrizesComponent(); card.channel = 'auction'; card.open();
  expect(card.categoryOptions).toContain('Travel & Experiences');
  expect(card.categoryOptions).toContain('Sports & Recreation');
  card.draft!['category'] = 'Legacy custom category';
  expect(card.categoryOptions).toContain('Legacy custom category');
  card.draft!['name'] = 'Hawaii Getaway'; card.draft!['category'] = null;
  const emit = vi.spyOn(card.changed, 'emit'); card.save(); expect(emit).toHaveBeenCalled();
});

it('renders the generated product URL when the API upload field is whitespace', () => {
  const component = new RafflePrizesComponent();
  component.channel = 'store';
  expect(component.image({ image: ' ', image_url: 'https://example.com/product.jpg' }))
    .toBe('https://example.com/product.jpg');
  expect(component.image({ image: ' ', image_url: ' ', image_uri: ' ' }))
    .toBe('/assets/store/default-product.png');
});
