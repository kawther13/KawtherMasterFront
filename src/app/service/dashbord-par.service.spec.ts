import { TestBed } from '@angular/core/testing';

import { DashbordParService } from './dashbord-par.service';

describe('DashbordParService', () => {
  let service: DashbordParService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DashbordParService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
