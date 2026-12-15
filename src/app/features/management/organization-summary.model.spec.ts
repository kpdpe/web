import { organizationSummary } from './organization-summary.model';

describe('organization summary', () => {
  it('uses aggregate counts independently of the limited recent-contact list', () => {
    const compact = { format: 'contact-summary-v1' as const, time_zone: 'America/Los_Angeles',
      as_of: '2026-12-01T22:00:00Z', total_contacts: 36504, invalid_date_count: 0,
      daily_counts: [{ day: '2026-11-30', count: 34738 }, { day: '2026-10-15', count: 2 }],
      recent: [{ create_date: '2026-12-01T04:18:44Z', first_name: 'Recent' }] };
    const s = organizationSummary([], [], 30, new Date('2026-12-01T22:00:00Z'), compact.time_zone, compact);
    expect(s.values.contacts).toBe(34738);
    expect(s.comparison('contacts')).toBe(1736800);
    expect(s.recent).toHaveLength(1);
    expect(s.contactDatesAvailable).toBe(true);
    expect(organizationSummary([], [], 30, new Date('2026-12-01T22:00:00Z'), 'UTC', compact).contactDatesAvailable).toBe(false);
  });
  const now = new Date(2026,8,17,12);
  const donation = {transactiondate:'2026-09-10T12:00:00',giveamount:100,channel:'donation',giveremail:'A@example.com'};
  it('separates donations from five revenue channels and counts unique donor emails', () => {
    const s=organizationSummary([donation,{...donation,giveamount:50,giveremail:'a@example.com'}, {...donation,channel:'event',giveamount:200}],[],30,now);
    expect(s.values).toEqual({donations:150,donors:1,revenue:200,contacts:0});
    expect(s.channels[0].percent).toBe(100);
    expect(s.channels.map(channel => [channel.name, channel.percent])).toEqual([
      ['Events',100],['Store',0],['Raffle',0],['Auction',0],['Class',0],
    ]);
    expect(s.trend.reduce((a,p)=>a+p.amount,0)).toBe(350);
  });
  it('compares equal periods and excludes future, invalid and out-of-range transactions', () => {
    const s=organizationSummary([donation,{...donation,transactiondate:'2026-08-01T12:00:00',giveamount:50},{...donation,transactiondate:'2026-09-18'},{...donation,transactiondate:'invalid'},{...donation,giveamount:'bad'},{...donation,transactiondate:'2026-01-01'}],[],30,now);
    expect(s.values.donations).toBe(100);
    expect(s.comparison('donations')).toBe(100);
    expect(s.comparison('revenue')).toBeNull();
  });
  it('counts only newly dated contacts and merges recent activity in date order', () => {
    const s=organizationSummary([donation],[{create_date:'2026-09-12T12:00:00',first_name:'Jo'},{create_date:'2026-06-01'},{}],30,now);
    expect(s.values.contacts).toBe(1);
    expect(s.contactDatesAvailable).toBe(false);
    expect(s.recent[0].title).toBe('New contact added');
    expect(s.recent[0].detail).toBe('Jo');
  });
  it('returns empty states without made-up growth', () => {
    const s=organizationSummary([],[],30,now);
    expect(s.hasRevenue).toBe(false);
    expect(s.channels).toHaveLength(5);
    expect(s.channels.every(channel => channel.amount === 0 && channel.percent === 0)).toBe(true);
    expect(s.comparison('donations')).toBeNull();
    expect(s.trend).toHaveLength(30);
  });
});

describe('organization fee metrics', () => {
  const now = new Date(2026,8,17);
  const transaction = {transactiondate:'2026-09-10', giveamount:10000, platformfees:200, processingfee:250, payercoveramount:0};
  it.each([
    [0, 0, 4.5],
    [405, 90, 0.45],
    [450, 100, 0],
    [451, 100, 0],
  ])('calculates actual coverage of $%s without estimating standard fees', (covered, coverage, cost) => {
    const summary = organizationSummary([{...transaction, payercoveramount:covered}],[],30,now);
    expect(summary.feesSaved).toBe(Math.min(covered, 450));
    expect(summary.grossFees).toBe(450);
    expect(summary.feeCoveragePercent).toBe(coverage);
    expect(summary.effectiveCost).toBeCloseTo(cost);
    expect(summary.originalVolume).toBe(10000);
  });
  it('excludes markup from the verified DEV payment', () => {
    const summary = organizationSummary([{...transaction, giveamount:13, platformfees:0.26, processingfee:0.586, payercoveramount:0.976}], [], 30, now);
    expect(summary.feesSaved).toBeCloseTo(0.846);
    expect(summary.effectiveCost).toBe(0);
  });
  it.each([0, 1.5, 20])('excludes markup of $%s from platform and processing fee savings', markup => {
    const summary = organizationSummary([
      {...transaction, platformfees: 2, processingfee: 3, markup, payercoveramount: 5 + markup},
    ], [], 30, now);
    expect(summary.feesSaved).toBe(5);
    expect(summary.grossFees).toBe(5);
    expect(summary.netFees).toBe(0);
    expect(summary.feeCoveragePercent).toBe(100);
  });
  it('does not apply one payment markup to another payment fees', () => {
    const summary = organizationSummary([
      {...transaction, giveamount:100, platformfees:2, processingfee:3, payercoveramount:8},
      {...transaction, giveamount:100, platformfees:2, processingfee:3, payercoveramount:0},
    ], [], 30, now);
    expect(summary.feesSaved).toBe(5);
    expect(summary.effectiveCost).toBe(2.5);
  });
  it('uses the ratio of totals across donations and all five revenue channels', () => {
    const s=organizationSummary([
      {...transaction, giveamount:100, platformfees:2, processingfee:3, payercoveramount:1},
      ...['event','store','raffle','auction','class'].map(channel => ({...transaction,channel})),
    ],[],30,now);
    expect(s.feesSaved).toBe(1);
    expect(s.originalVolume).toBe(50100);
    expect(s.grossFees).toBe(2255);
    expect(s.effectiveCost).toBeCloseTo(2254/50100*100);
    expect(s.feeCoveragePercent).toBeCloseTo(1/2255*100);
  });
  it('does not report a zero rate for missing fee data or zero donation volume', () => {
    expect(organizationSummary([],[],30,now).effectiveCost).toBeNull();
    const s=organizationSummary([{transactiondate:'2026-09-10',giveamount:100}],[],30,now);
    expect(s.feesSaved).toBeNull();
    expect(s.effectiveCost).toBeNull();
  });
  it.each([30,60,90])('keeps all fee inputs in the selected %s-day period', days => {
    const start = new Date(now); start.setDate(start.getDate()-days+1);
    const before = new Date(start); before.setDate(before.getDate()-1);
    const summary = organizationSummary([
      {...transaction,transactiondate:start.toISOString(),payercoveramount:405},
      {...transaction,transactiondate:before.toISOString(),payercoveramount:999},
      {...transaction,transactiondate:'2026-09-18'},
    ],[],days,now);
    expect(summary.feesSaved).toBe(405);
    expect(summary.originalVolume).toBe(10000);
    expect(summary.grossFees).toBe(450);
    expect(summary.effectiveCost).toBeCloseTo(0.45);
  });
  it.each([0,-100])('shows neutral state for nonpositive original volume %s', giveamount => {
    const summary=organizationSummary([{...transaction,giveamount}],[],30,now);
    expect(summary.hasNoTransactionVolume).toBe(true);
    expect(summary.effectiveCost).toBeNull();
    expect(summary.feeCoveragePercent).toBeNull();
  });
  it.each([undefined,true,'invalid',Infinity])('does not turn missing/invalid fee data %s into zero', platformfees => {
    const summary=organizationSummary([{...transaction,platformfees,payercoveramount:405}],[],30,now);
    expect(summary.effectiveCost).toBeNull();
    expect(summary.feeCoveragePercent).toBeNull();
    // Covered fees cannot be separated from markup when fee data is missing.
    expect(summary.feesSaved).toBeNull();
  });
  it.each([null, '', ' '])('shows zero for empty optional fee cells %s', empty => {
    const summary = organizationSummary([
      {...transaction, platformfees: empty, processingfee: empty, payercoveramount: empty},
    ], [], 30, now);
    expect(summary.feesSaved).toBe(0);
    expect(summary.effectiveCost).toBe(0);
    expect(summary.feeCoveragePercent).toBe(0);
  });
  it('keeps recorded fees when another transaction has empty fee cells', () => {
    const summary = organizationSummary([
      {...transaction, payercoveramount: 405},
      {...transaction, platformfees: null, processingfee: null, payercoveramount: null},
    ], [], 30, now);
    expect(summary.feesSaved).toBe(405);
    expect(summary.grossFees).toBe(450);
    expect(summary.effectiveCost).toBeCloseTo(0.225);
  });
  it('preserves explicit zero fees without implying full supporter coverage', () => {
    const summary=organizationSummary([{...transaction,platformfees:0,processingfee:0}],[],30,now);
    expect(summary.effectiveCost).toBe(0);
    expect(summary.feeCoveragePercent).toBe(0);
  });
  it('accepts report numeric strings and ignores charged amount and coverage flag', () => {
    const summary=organizationSummary([{...transaction,giveamount:'10000',platformfees:'200',processingfee:'250',payercoveramount:'405',totalamount:10405,ispayercoveringfee:false}],[],30,now);
    expect(summary.effectiveCost).toBeCloseTo(0.45);
    expect(summary.feeCoveragePercent).toBe(90);
  });
  it('includes signed adjustments already present in the successful-transaction report', () => {
    const summary=organizationSummary([transaction,{...transaction,giveamount:-1000,platformfees:-20,processingfee:-25,payercoveramount:0}],[],30,now);
    expect(summary.originalVolume).toBe(9000);
    expect(summary.grossFees).toBe(405);
    expect(summary.effectiveCost).toBe(4.5);
  });
  it('clamps negative coverage adjustments at zero percent', () => {
    const summary=organizationSummary([{...transaction,payercoveramount:-1}],[],30,now);
    expect(summary.feeCoveragePercent).toBe(0);
    expect(summary.netFees).toBe(451);
  });
  it('keeps channel order and percentages when several channels have revenue', () => {
    const summary = organizationSummary([
      {...transaction,channel:'store',giveamount:75},
      {...transaction,channel:'auction',giveamount:25},
    ],[],30,now);
    expect(summary.channels.map(channel => channel.percent)).toEqual([0,75,0,25,0]);
    expect(summary.channels.reduce((total,channel) => total + channel.percent,0)).toBe(100);
  });
});

describe('transaction report UTC timestamps', () => {
  const now = new Date('2026-11-11T22:00:00Z');
  const donation = {
    transactiondate: '2026-11-11T20:18:04', giveamount: 5, channel: 'donate',
    giveremail: 'donor@example.test', givername: 'Donor',
    platformfees: 0.1, processingfee: 0.41, payercoveramount: 0,
  };

  it.each([
    '2026-11-11T20:18:04',
    '2026-11-11 20:18:04',
    '2026-11-11T20:18:04Z',
    '2026-11-11T12:18:04-08:00',
    '2026-11-12T05:18:04+09:00',
  ])('includes the $5 donation consistently for %s', transactiondate => {
    const summary = organizationSummary([{ ...donation, transactiondate }], [], 30, now);
    expect(summary.values.donations).toBe(5);
    expect(summary.values.donors).toBe(1);
    expect(summary.originalVolume).toBe(5);
    expect(summary.grossFees).toBeCloseTo(0.51);
    expect(summary.effectiveCost).toBeCloseTo(10.2);
    expect(summary.trend.reduce((total, point) => total + point.amount, 0)).toBe(5);
    expect(summary.recent[0].date.toISOString()).toBe('2026-11-11T20:18:04.000Z');
  });

  it('still excludes truly future and invalid timestamps from totals and fees', () => {
    const summary = organizationSummary([
      donation,
      { ...donation, transactiondate: '2026-11-11T22:00:01' },
      { ...donation, transactiondate: 'invalid' },
    ], [], 30, now);
    expect(summary.values.donations).toBe(5);
    expect(summary.originalVolume).toBe(5);
    expect(summary.recent).toHaveLength(1);
  });

  it('preserves fractional seconds and the exact current-time boundary', () => {
    const summary = organizationSummary([
      { ...donation, transactiondate: '2026-11-11T21:59:59.999' },
      { ...donation, transactiondate: '2026-11-11T22:00:00.000' },
      { ...donation, transactiondate: '2026-11-11T22:00:00.001' },
    ], [], 30, now);
    expect(summary.values.donations).toBe(10);
    expect(summary.originalVolume).toBe(10);
  });

  it('does not shift UTC timestamps during the daylight-saving fallback', () => {
    const summary = organizationSummary([
      { ...donation, transactiondate: '2026-11-01T08:30:00' },
      { ...donation, transactiondate: '2026-11-01T09:30:00' },
    ], [], 30, new Date('2026-11-01T10:00:00Z'));
    expect(summary.values.donations).toBe(10);
    expect(summary.recent.map(entry => entry.date.toISOString())).toEqual([
      '2026-11-01T09:30:00.000Z', '2026-11-01T08:30:00.000Z',
    ]);
  });
});

it('includes newly created UTC contacts without treating them as future activity', () => {
  const summary = organizationSummary([], [{ create_date: '2026-11-11T20:18:04', name: 'New donor' }], 30, new Date('2026-11-11T22:00:00Z'));
  expect(summary.values.contacts).toBe(1);
  expect(summary.recent[0].date.toISOString()).toBe('2026-11-11T20:18:04.000Z');
});


it('buckets donations and fees by organization day across daylight saving changes', () => {
  const rows = [
    {transactiondate:'2026-03-08T07:30:00',giveamount:100,platformfees:1,processingfee:1,payercoveramount:0},
    {transactiondate:'2026-03-09T01:30:00',giveamount:5,platformfees:0.1,processingfee:0.41,payercoveramount:0},
  ];
  const result = organizationSummary(rows, [], 1, new Date('2026-03-09T06:00:00Z'), 'America/Los_Angeles');
  expect(result.values.donations).toBe(5);
  expect(result.grossFees).toBeCloseTo(0.51);
  expect(result.trend).toEqual([{label:'Mar 8',amount:5}]);
});
