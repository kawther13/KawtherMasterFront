import { TestBed } from '@angular/core/testing';

import { DashboardChallengeService } from './dashboard-challenge.service';

describe('DashboardChallengeService', () => {
  let service: DashboardChallengeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DashboardChallengeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
