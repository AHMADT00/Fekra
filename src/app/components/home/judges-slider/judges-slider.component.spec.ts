import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JudgesSliderComponent } from './judges-slider.component';

describe('JudgesSliderComponent', () => {
  let component: JudgesSliderComponent;
  let fixture: ComponentFixture<JudgesSliderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ JudgesSliderComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(JudgesSliderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
