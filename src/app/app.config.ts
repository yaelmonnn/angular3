import { InjectionToken } from '@angular/core';

export interface AppConfig {
  apiUrl: string;
  featureFlagDemo: boolean;
}

export const APP_CONFIG = new InjectionToken<AppConfig>('app.config');

export const APP_CONFIG_VALUE: AppConfig = {
  apiUrl: 'http://localhost:3000/api',
  featureFlagDemo: true
};
