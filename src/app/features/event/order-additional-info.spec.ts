import { formatOrderAdditionalInfo } from './order-additional-info';
describe('Event Ticket additional information',()=>{
 it('formats the existing web contract including false and numeric zero without dropping values',()=>{
  expect(formatOrderAdditionalInfo([{label:'Access',type:'boolean',item_data:true},{label:'Guest',type:'boolean',item_data:'false'},{label:'Count',type:'number',item_data:0},{label:'Time',type:'time',item_data:'18:05'}])).toEqual([{label:'Access',value:'Yes'},{label:'Guest',value:'No'},{label:'Count',value:'0'},{label:'Time',value:'6:05 PM'}]);
 });
 it('preserves invalid dates and unknown text safely without HTML interpretation',()=>{
  expect(formatOrderAdditionalInfo([null,{label:'Date',type:'date',item_data:'unknown'},{label:'Text',item_data:'<script>example</script>'}])).toEqual([{label:'Date',value:'unknown'},{label:'Text',value:'<script>example</script>'}]);
  expect(formatOrderAdditionalInfo(undefined)).toEqual([]);
 });
});
