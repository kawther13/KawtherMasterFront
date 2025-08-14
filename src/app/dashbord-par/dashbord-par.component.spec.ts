import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashbordParComponent } from './dashbord-par.component';

describe('DashbordParComponent', () => {
  let component: DashbordParComponent;
  let fixture: ComponentFixture<DashbordParComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashbordParComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashbordParComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
