export interface GridColumn {
  readonly field: string;
  readonly header: string;
  readonly width: string;
  readonly type?: string;
  readonly format?: string;
}
export const CONTACT_GROUP_COLUMNS: readonly GridColumn[] = [
  { field: 'name', header: 'Name', width: '180' },
  { field: 'description', header: 'Description', width: '240' },
  { field: 'group_type', header: 'Type', width: '120' },
];
