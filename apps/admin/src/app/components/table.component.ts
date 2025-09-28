import { Component } from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}

const ELEMENT_DATA: PeriodicElement[] = [
  { position: 1, name: '', weight: 0, symbol: '' },
  { position: 2, name: '', weight: 0, symbol: '' },
  { position: 3, name: '', weight: 0, symbol: '' },
  { position: 4, name: '', weight: 0, symbol: '' },
  { position: 5, name: '', weight: 0, symbol: '' },
  { position: 6, name: '', weight: 0, symbol: '' },
  { position: 7, name: '', weight: 0, symbol: '' },
  { position: 8, name: '', weight: 0, symbol: '' },
  { position: 9, name: '', weight: 0, symbol: '' },
  { position: 10, name: '', weight: 0, symbol: '' },
];

@Component({
  selector: 'app-table-basic-example',
  imports: [CommonModule, FormsModule, MatInputModule, MatTableModule],
  styles: [
    `
      table {
        width: 100%;
      }
      .example-form-field {
        transform: translateY(12px);
      }
      input {
        width: 100%;
        box-sizing: border-box;
      }
    `,
  ],
  template: `
    <div style="padding: 100px;">
      <table mat-table [dataSource]="dataSource" class="mat-elevation-z8">
        <!-- Position Column -->
        <ng-container matColumnDef="position">
          <th mat-header-cell *matHeaderCellDef>No.</th>
          <td mat-cell *matCellDef="let element; let i = index">
            {{ i + 1 }}
          </td>
        </ng-container>

        <!-- Name Column -->
        <ng-container matColumnDef="name">
          <th mat-header-cell *matHeaderCellDef>Name</th>
          <td mat-cell *matCellDef="let element; let rowIndex = index">
            <mat-form-field class="example-form-field">
              <input
                matInput
                [(ngModel)]="element.name"
                (paste)="onPaste($event, rowIndex, 'name')"
              />
            </mat-form-field>
          </td>
        </ng-container>

        <!-- Weight Column -->
        <ng-container matColumnDef="weight">
          <th mat-header-cell *matHeaderCellDef>Weight</th>
          <td mat-cell *matCellDef="let element; let rowIndex = index">
            <mat-form-field class="example-form-field">
              <input
                matInput
                [(ngModel)]="element.weight"
                (paste)="onPaste($event, rowIndex, 'weight')"
              />
            </mat-form-field>
          </td>
        </ng-container>

        <!-- Symbol Column -->
        <ng-container matColumnDef="symbol">
          <th mat-header-cell *matHeaderCellDef>Symbol</th>
          <td mat-cell *matCellDef="let element; let rowIndex = index">
            <mat-form-field class="example-form-field">
              <input
                matInput
                [(ngModel)]="element.symbol"
                (paste)="onPaste($event, rowIndex, 'symbol')"
              />
            </mat-form-field>
          </td>
        </ng-container>

        <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
        <tr mat-row *matRowDef="let row; columns: displayedColumns"></tr>
      </table>
    </div>
  `,
})
export class TableBasicExample {
  displayedColumns: string[] = ['position', 'name', 'weight', 'symbol'];
  dataSource = ELEMENT_DATA;

  // 处理粘贴事件，支持从 Excel、表格等粘贴多行多列
  onPaste(
    event: ClipboardEvent,
    startRow: number,
    startColumn: keyof PeriodicElement
  ) {
    event.preventDefault();
    const clipboardData = event.clipboardData;

    const pastedText = clipboardData?.getData('text/plain') ?? '';
    const rows = pastedText
      .split('\r\n')
      .filter((row) => !!row)
      .map((row) => row.split('\t'));

    console.log(rows);

    const columnOrder: (keyof PeriodicElement)[] = ['name', 'weight', 'symbol'];

    for (let i = 0; i < rows.length; i++) {
      const rowData = rows[i];
      const dataRow = this.dataSource[startRow + i];
      if (!dataRow) break;

      const colStartIndex = columnOrder.indexOf(startColumn);

      for (let j = 0; j < rowData.length; j++) {
        const colKey = columnOrder[colStartIndex + j];
        if (!colKey) continue;
        const value = rowData[j];

        // 类型转换
        Reflect.set(dataRow, colKey, value);
      }
    }
  }
}
