import { Component, Input } from '@angular/core';

import { TableBasicExample } from '../components/table.component';

export interface MenuItem {
  title: string;
  icon?: string;
  children?: MenuItem[];
}

@Component({
  imports: [TableBasicExample],
  styles: [``],
  template: `<app-table-basic-example></app-table-basic-example>`,
})
export class ExampleComponent {}
