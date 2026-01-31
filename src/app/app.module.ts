import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { HelloComponent } from './hello.component';
import { HighlightDirective } from './highlight.directive';
import { CommonModule } from '@angular/common';
import { AppRoutingModule } from './app-routing.module';
import { AlertComponent } from './alert/alert.component';
import { CitiesComponent } from './cities/cities.component';
import { HomeComponent } from './home/home.component';
import { OverViewComponent } from './over-view/over-view.component';
@NgModule({
  imports: [BrowserModule, FormsModule, CommonModule, AppRoutingModule],
  declarations: [
    AppComponent,
    HelloComponent,
    HighlightDirective,
    HomeComponent,
    AlertComponent,
    CitiesComponent,
    OverViewComponent,
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
