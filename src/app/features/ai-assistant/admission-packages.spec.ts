import { admissionSuggestions, repriceAdmissions } from './admission-packages';
describe('Shared admission packages', () => {
 it('prices packages with no more than ten percent discount', () => {
  const rows=admissionSuggestions('Dinner',50);
  expect(rows.map(r=>r['price'])).toEqual([50,95,180,360,450]);
  expect(rows.map(r=>r['admissions_per_ticket'])).toEqual([1,2,4,8,10]);
 });
 it('preserves manual overrides even when they equal a later suggested price', () => {
  let rows=admissionSuggestions('Dinner',50);
  rows=repriceAdmissions(rows,1,{...rows[1],price:190});
  rows=repriceAdmissions(rows,0,{...rows[0],price:100});
  rows=repriceAdmissions(rows,0,{...rows[0],price:200});
  expect(rows[1]['price']).toBe(190);
  expect(rows[2]['price']).toBe(720);
 });
 it('preserves supplied custom pricing and uses whole dollars', () => {
  const rows=admissionSuggestions('Dinner',51);
  rows[2]['price']=175;
  const next=repriceAdmissions(rows,0,{...rows[0],price:61});
  expect(next[2]['price']).toBe(175);
  expect(next[1]['price']).toBe(116);
  expect(admissionSuggestions()[0]['price']).toBe(50);
  expect(admissionSuggestions('General Admission',0)).toHaveLength(1);
  expect(repriceAdmissions(admissionSuggestions(),0,{...admissionSuggestions()[0],price:0})).toHaveLength(1);
 });
});
