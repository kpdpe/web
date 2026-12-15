import { TestBed } from '@angular/core/testing';
import { EMPTY } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';
import { ApiClientService } from '../../../core/api/api-client.service';
import { MeasurementDashboardService } from './measurement-dashboard.service';

describe('Read-only measurement transport', () => {
  it('uses the existing authenticated GET boundary with encoded scope and no runway override', () => {
    const get = vi.fn().mockReturnValue(EMPTY);
    TestBed.configureTestingModule({ providers: [{ provide: ApiClientService, useValue: { get } }] });
    TestBed.inject(MeasurementDashboardService).read({ organization: 'a&b', campaign: '', start: 100, end: 200 }).subscribe();
    expect(get).toHaveBeenCalledExactlyOnceWith('operations/measurement-dashboard?start=100&end=200&organization_id=a%26b');
  });
});
