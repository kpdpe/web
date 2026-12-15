import { of, firstValueFrom } from 'rxjs';
import { ClassService } from './class.service';
import { ApiClientService } from '../../core/api/api-client.service';

describe('Production class enrollment response', () => {
  it('normalizes nested enrollment and excludes dates without participants', async () => {
    const api = { get: vi.fn(() => of({ classes: [{ class_id: 'a', name: 'Yoga' }], class_enrollment: {
      a: [
        { class_date_time: '2030-01-01T00:00:00Z', max_capacity: 10, available_capacity: 8 },
        { class_date_time: '2030-01-02T00:00:00Z', max_capacity: 10, available_capacity: 10 },
      ],
    } })) };
    const service = new ClassService(api as unknown as ApiClientService);
    const rows = await firstValueFrom(service.getOrganizationClassEnrollment('org'));
    expect(rows).toEqual([expect.objectContaining({ class_id: 'a', class_date_time: '2030-01-01T00:00:00Z', signup_count: 2 })]);
    expect(api.get).toHaveBeenCalledWith('/organization/org/classes/enrollment');
  });
});
