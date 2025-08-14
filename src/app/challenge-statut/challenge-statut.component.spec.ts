import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChallengeStatutComponent } from './challenge-statut.component';

describe('ChallengeStatutComponent', () => {
  let component: ChallengeStatutComponent;
  let fixture: ComponentFixture<ChallengeStatutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChallengeStatutComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChallengeStatutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
