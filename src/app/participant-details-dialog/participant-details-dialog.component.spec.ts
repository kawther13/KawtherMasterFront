import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParticipantDetailsDialogComponent } from './participant-details-dialog.component';

describe('ParticipantDetailsDialogComponent', () => {
  let component: ParticipantDetailsDialogComponent;
  let fixture: ComponentFixture<ParticipantDetailsDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParticipantDetailsDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ParticipantDetailsDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
