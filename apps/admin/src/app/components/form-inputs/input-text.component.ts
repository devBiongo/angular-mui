import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-input-text',
  standalone: true,
  imports: [FormsModule, MatFormFieldModule, MatInputModule],
  template: `
    <mat-form-field appearance="fill" class="full-width">
      @if (label) {
      <mat-label>{{ label }}</mat-label>
      }
      <input
        matInput
        [placeholder]="placeholder"
        [(ngModel)]="model"
        [type]="type"
        [disabled]="disabled"
        [required]="required"
      />
    </mat-form-field>
  `,
  styles: [
    `
      .full-width {
        width: 100%;
      }
    `,
  ],
})
export class InputTextComponent {
  @Input() label = '';
  @Input() placeholder = '';
  @Input() type = 'text';
  @Input() disabled = false;
  @Input() required = false;

  // 用于双向绑定的值
  @Input() model: any;
}
