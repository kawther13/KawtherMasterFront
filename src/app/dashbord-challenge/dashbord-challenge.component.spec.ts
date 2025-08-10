import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashbordChallengeComponent } from './dashbord-challenge.component';

describe('DashbordChallengeComponent', () => {
  let component: DashbordChallengeComponent;
  let fixture: ComponentFixture<DashbordChallengeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashbordChallengeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashbordChallengeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
