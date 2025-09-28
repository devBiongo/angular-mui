import { Component, inject, OnInit } from '@angular/core';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MenuItem, MenuItemComponent } from './components/menu.component';
import { MatListModule } from '@angular/material/list';

@Component({
  imports: [
    MatSidenavModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MenuItemComponent,
    MatListModule,
  ],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss',
})
export class LayoutComponent implements OnInit {
  isMobile = false;
  opened = true;

  private breakpointObserver = inject(BreakpointObserver);

  ngOnInit() {
    this.breakpointObserver
      .observe([Breakpoints.Medium, Breakpoints.Small, Breakpoints.XSmall])
      .subscribe((result) => {
        this.isMobile = result.matches;
        this.opened = !this.isMobile; // 大屏幕默认展开，小屏幕默认关闭
      });
  }

  
  toggleSidenav() {
    this.opened = !this.opened;
  }

  menuItems: MenuItem[] = [
    { title: 'Home', icon: 'home' },
    {
      title: 'Dashboard',
      icon: 'dashboard',
      children: [
        {
          title: 'dashboard-1',
        },
        { title: 'dashboard-2' },
        { title: 'dashboard-3' },
      ],
    },
  ];
}
