type Admission = Record<string, any>;
export const admissionPackages = [
  {name:'General Admission', count:1, discount:0},
  {name:'Couples Admission', count:2, discount:0.05},
  {name:'Group of 4', count:4, discount:0.10},
  {name:'Table of 8', count:8, discount:0.10},
  {name:'Table of 10', count:10, discount:0.10},
];
export const admissionPackagePrice = (price:number, count:number):number =>
  Math.ceil(price * count * (100 - (count === 2 ? 5 : count >= 4 ? 10 : 0)) / 100);
export function admissionSuggestions(format = 'General Admission', basePrice = 50): Admission[] {
  return admissionPackages.filter(p => basePrice > 0 || p.count === 1).map(p => ({name:p.name, label:p.name, admission_format:format,
    admissions_per_ticket:p.count, price:admissionPackagePrice(basePrice,p.count),
    description:'Admission only. Raffle entries and auction purchases are separate.',
    min_allowed:1, max_allowed:0, max_capacity:0, available:true}));
}
export function repriceAdmissions(rows:Admission[], index:number, updated:Admission):Admission[] {
  const previous = rows[index];
  const next = {...updated};
  if (Number(previous['price']) !== Number(next['price']) && Number(previous['admissions_per_ticket'] || 1) > 1)
    next['price_manually_edited'] = true;
  const isBase = Number(previous['admissions_per_ticket'] || 1) === 1 && Number(next['admissions_per_ticket'] || 1) === 1;
  return rows.map((row,i) => {
    if (i === index) return next;
    const count = Number(row['admissions_per_ticket'] || 1);
    const known = admissionPackages.some(p => p.name === row['name'] && p.count === count);
    if (!isBase || !known || count === 1) return row;
    const sameFormat = (row['admission_format'] || 'General Admission') === (previous['admission_format'] || 'General Admission');
    if (!sameFormat) return row;
    const automatic = !row['price_manually_edited'] && Number(row['price']) === admissionPackagePrice(Number(previous['price']), count);
    return {...row, admission_format:next['admission_format'] || 'General Admission',
      ...(automatic ? {price:admissionPackagePrice(Number(next['price']),count)} : {})};
  }).filter(row => !(isBase && Number(next['price']) === 0 && Number(row['admissions_per_ticket'] || 1) > 1 &&
    !row['price_manually_edited'] && Number(row['price']) === 0 && admissionPackages.some(p => p.name === row['name']) &&
    (row['admission_format'] || 'General Admission') === (next['admission_format'] || 'General Admission')));
}