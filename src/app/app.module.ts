import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule }  from './app-routing.module';
import { AppComponent }      from './app.component';
import { NavbarComponent }   from './shared/components/navbar/navbar.component';
import { FooterComponent }   from './shared/components/footer/footer.component';
import { JwtInterceptor }    from './core/interceptors/jwt.interceptor';
import { ApiService }        from './shared/services/api.service';
import { AuthGuard }         from './core/guards/auth.guard';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FooterComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [
    ApiService,
    AuthGuard,
    {
      provide:  HTTP_INTERCEPTORS,
      useClass: JwtInterceptor,
      multi:    true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}