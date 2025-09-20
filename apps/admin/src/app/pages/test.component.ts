import { Component, Input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatExpansionModule } from '@angular/material/expansion';

import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';

export interface MenuItem {
  title: string;
  icon?: string;
  children?: MenuItem[];
}

@Component({
  selector: 'app-menu-item',
  standalone: true,
  imports: [
    MatExpansionModule,
    MatButtonModule,
    MatDividerModule,
    MatIconModule,
    MatListModule,
    MenuItemComponent,
  ],
  styles: [
    `
      ::ng-deep .mat-expansion-panel-body {
        padding: 0px !important;
      }
      .icon {
        font-size: 20px;
      }
    `,
  ],
  template: `
    @if (menuItem.children) {
    <mat-expansion-panel>
      <mat-expansion-panel-header>
        <mat-panel-title [style.padding-left.px]="titlePx">
          <div style="display: flex;align-items: center;gap: 12px">
            @if(menuItem.icon){
            <mat-icon [fontIcon]="menuItem.icon" class="icon"></mat-icon>
            }
            <span>{{ menuItem.title }}</span>
          </div>
        </mat-panel-title>
      </mat-expansion-panel-header>

      <mat-nav-list>
        @for (child of menuItem.children; track child.title) {
        <app-menu-item [menuItem]="child" [level]="level + 1"></app-menu-item>
        }
      </mat-nav-list>
    </mat-expansion-panel>
    } @else {
    <mat-list-item style="border-radius: 0px;">
      <div
        style="display: flex;align-items: center;gap: 12px"
        [style.padding-left.px]="spanPx"
      >
        @if(menuItem.icon){
        <mat-icon [fontIcon]="menuItem.icon" class="icon"></mat-icon>
        }
        <span>{{ menuItem.title }}</span>
      </div>
    </mat-list-item>
    }
  `,
})
export class MenuItemComponent {
  @Input()
  public menuItem!: MenuItem;

  @Input()
  public level = 0;

  private paddingStep = 36;

  get titlePx() {
    return this.level * this.paddingStep;
  }

  get spanPx() {
    return this.titlePx + 8;
  }
}

@Component({
  imports: [
    MatExpansionModule,
    MatButtonModule,
    MatButtonModule,
    MatDividerModule,
    MatIconModule,
    MatListModule,
    MenuItemComponent,
  ],
  template: `
    <div style="margin: auto;margin-top: 100px;width: 250px;border: 1px solid">
      <mat-nav-list>
        @for(item of menuItems;track item.title){
        <app-menu-item [menuItem]="item" [level]="0"></app-menu-item>
        }
      </mat-nav-list>
    </div>
  `,
})
export class TestComponent {
  menuItems: MenuItem[] = [
    { title: 'Home', icon: 'home' },
    {
      title: 'Dashboard',
      icon: 'dashboard',
      children: [
        {
          title: 'dashboard-1',
          children: [
            {
              title: 'dashboard-1-1',
              children: [
                { title: 'dashboard-1-1' },
                { title: 'dashboard-1-2' },
              ],
            },
            { title: 'dashboard-1-2' },
          ],
        },
        { title: 'dashboard-2' },
        { title: 'dashboard-3' },
      ],
    },
  ];
}
