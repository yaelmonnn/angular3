import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule, Routes } from '@angular/router';
import { StoreModule } from '@ngrx/store';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';

import { AppComponent } from './app.component';
import { ProtectedComponent } from './pages/protected/protected.component';
import { LoginComponent } from './pages/login/login.component';

import { itemsReducer, itemsFeatureKey } from './store/reducers/items.reducer';
import { APP_CONFIG, APP_CONFIG_VALUE } from './app.config';

import { Logger } from './services/logger';
import { ConsoleLoggerService } from './services/console-logger.service';
import { AliasService } from './services/alias.service';
import { AuthGuard } from './guards/auth.guard';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'protected', component: ProtectedComponent, canActivate: [AuthGuard] }, // ruta protegida (2)
  { path: '**', redirectTo: 'login' }
];

@NgModule({
  declarations: [
    AppComponent,
    ProtectedComponent,
    LoginComponent
  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    HttpClientModule,
    RouterModule.forRoot(routes),
    StoreModule.forRoot({ [itemsFeatureKey]: itemsReducer }),
    StoreDevtoolsModule.instrument({ maxAge: 25 })
  ],
  providers: [
    // InjectionToken con literal (3)
    { provide: APP_CONFIG, useValue: APP_CONFIG_VALUE },

    // useClass: proveer Logger con implementation ConsoleLoggerService (4)
    { provide: Logger, useClass: ConsoleLoggerService },

    // useExisting: proveer un token 'AliasToken' que usa la misma instancia de AliasService (5)
    { provide: 'AliasToken', useExisting: AliasService },

    // AliasService se registra normalmente
    AliasService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
