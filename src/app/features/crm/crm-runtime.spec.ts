import { TestBed } from '@angular/core/testing';
import { Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { CrmService } from './crm.service';
import { CrmManagementPage } from './crm-management.page';

describe('CRM page runtime providers', () => {
  it('creates the component with the real Syncfusion providers', async () => {
    TestBed.configureTestingModule({
      imports: [CrmManagementPage],
      providers: [
        { provide: CrmService, useValue: {} },
        { provide: AuthSessionService, useValue: {} },
        { provide: Router, useValue: {} },
        { provide: ActivatedRoute, useValue: {} },
        { provide: Location, useValue: {} },
      ],
    });
    // Isolate provider construction from API requests and child templates.
    // Keep the component's real providers: a plain constructor test misses NG0204.
    TestBed.overrideComponent(CrmManagementPage, { set: { imports: [], template: '' } });
    await TestBed.compileComponents();
    const fixture = TestBed.createComponent(CrmManagementPage);
    expect(fixture.componentInstance).toBeInstanceOf(CrmManagementPage);
  });
});
