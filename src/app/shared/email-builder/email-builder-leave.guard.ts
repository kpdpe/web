import { CanDeactivateFn } from '@angular/router';

export const emailBuilderLeaveGuard: CanDeactivateFn<{
  canLeaveEmailBuilder(): boolean | Promise<boolean>;
}> = component => component.canLeaveEmailBuilder();
