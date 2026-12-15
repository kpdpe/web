import { eventAttributeNameKey, eventAttributeOptions } from './event-attribute-options';

describe('Event attribute name deduplication', () => {
  const rows = [
    { ticket_attribute_id: 'default-table', name: 'Table of 8 ', default: true, max_capacity: 8 },
    { ticket_attribute_id: 'custom-table', name: 'Table of 8', max_capacity: 0 },
    { ticket_attribute_id: 'early-c', name: 'Early-bird General Admission', max_capacity: 40 },
    { ticket_attribute_id: 'early-b', name: 'Early‑Bird General Admission', max_capacity: 50 },
    { ticket_attribute_id: 'early-a', name: 'Early Bird — General Admission', max_capacity: 50 },
  ];

  it('consolidates the five reported records into two choices', () => {
    const options = eventAttributeOptions(rows);
    expect(options).toHaveLength(2);
    expect(options.map(row => row.ticket_attribute_id)).toEqual(['default-table', 'early-a']);
    expect(options[0].displayName).toBe('Table of 8');
    expect(rows).toHaveLength(5);
  });

  it('ignores Unicode dash, nonbreaking-space and case differences', () => {
    expect(eventAttributeNameKey(' EARLY‑Bird\u00a0General Admission '))
      .toBe(eventAttributeNameKey('Early Bird — General Admission'));
  });

  it('chooses the same records regardless of response order', () => {
    expect(eventAttributeOptions([...rows].reverse()).map(row => row.ticket_attribute_id).sort())
      .toEqual(eventAttributeOptions(rows).map(row => row.ticket_attribute_id).sort());
  });

  it.each(['custom-table', 'early-b', 'early-c'])('retains an existing ticket reference to %s', id => {
    const options = eventAttributeOptions(rows, id);
    expect(options).toHaveLength(2);
    expect(options.some(row => row.ticket_attribute_id === id)).toBe(true);
  });

  it('does not merge different names and preserves the all-zero General Admission ID', () => {
    const id = '00000000-0000-0000-0000-000000000000';
    const general = { name: 'General Admission', ticket_attribute_id: id };
    const options = eventAttributeOptions([...rows, general, general, {name: 'Early Bird', ticket_attribute_id:'early'}]);
    expect(options).toHaveLength(4);
    expect(options.some(row => row.ticket_attribute_id === id)).toBe(true);
  });
});
