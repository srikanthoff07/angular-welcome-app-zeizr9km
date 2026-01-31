import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { OverViewComponent } from './over-view/over-view.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'over-view', component: OverViewComponent },
  { path: 'home', component: HomeComponent },

  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
