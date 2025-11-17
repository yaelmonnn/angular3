import { Injectable } from '@angular/core';
import { Logger } from './logger';

@Injectable({ providedIn: 'root' })
export class ConsoleLoggerService implements Logger {
  log(msg: string) {
    console.log('[ConsoleLogger]', msg);
  }
}
