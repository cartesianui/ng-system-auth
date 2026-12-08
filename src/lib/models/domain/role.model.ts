import { BaseModel, EntityMeta } from '@cartesianui/platform-common';
import { Validators } from '@angular/forms';

export interface IRole {
  type?: string | undefined;
  id?: string | undefined;
  name?: string | undefined;
  guardName?: string | undefined;
  description?: string | undefined;
  displayName?: string | undefined;
  level?: number | undefined;
  permissions?: any | undefined;
  /** A role that comes only with an AI employee's type; never given to a person. */
  aiEmployeeOnly?: boolean | undefined;
}

@EntityMeta({
  list: [
    // One cell, two lines: display name with a Copy ID button on top, the name (slug) under it, small and muted.
    // The key stays `name`, so the column still sorts by name and opens the edit form.
    {
      key: 'name',
      label: 'Role',
      opt: {
        // ~20 / 80 with Description: the datatable runs columnMode 'force', which shares the row by these widths.
        width: '200',
        link: true,
        formatter: {
          type: 'multiline',
          separator: 'br',
          items: [
            [
              { key: 'displayName', displayAs: 'text' },
              { key: 'id', type: 'copy', showValue: false },
            ],
            { key: 'name', displayAs: 'muted' }
          ]
        }
      }
    },
    // Wraps inside the cell instead of being cut off; the listing sets `rowHeight` to 'auto' for it.
    { key: 'description', label: 'Description', opt: { width: '800', formatter: { displayAs: 'text', class: 'text-wrap' } } },
  ],
  form: [
    { key: 'name', label: 'Name', opt: { validators: [Validators.required, Validators.maxLength(255)] } },
    { key: 'displayName', label: 'Display Name', opt: {} },
    { key: 'description', label: 'Description', opt: {} },
  ],
  search: [
    'name:like',
    'displayName:like'
  ]
})
export class Role extends BaseModel implements IRole {
  type: string;
  id: string;
  name: string;
  guardName: string;
  description: string;
  displayName: string;
  level: number;
  permissions: any;
  aiEmployeeOnly: boolean;

  constructor(data?: IRole) {
    super(data);
  }

}
