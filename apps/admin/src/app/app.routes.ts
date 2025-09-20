import { Route } from '@angular/router';
import { LayoutComponent } from './Layout/layout.component';
import { TestComponent } from './pages/test.component';

export const appRoutes: Route[] = [
  { path: '', component: LayoutComponent },
  { path: 'test', component: TestComponent },
];
