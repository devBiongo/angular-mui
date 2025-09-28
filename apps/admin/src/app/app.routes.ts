import { Route } from '@angular/router';
import { LayoutComponent } from './Layout/layout.component';
import { TestComponent } from './pages/test.component';
import { ExampleComponent } from './pages/example.component';

export const appRoutes: Route[] = [
  { path: '', component: LayoutComponent },
  { path: 'test', component: TestComponent },
  { path: 'example', component: ExampleComponent },
];
