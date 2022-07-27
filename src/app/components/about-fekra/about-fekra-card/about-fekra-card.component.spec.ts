import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutFekraCardComponent } from './about-fekra-card.component';

describe('AboutFekraCardComponent', () => {
  let component: AboutFekraCardComponent;
  let fixture: ComponentFixture<AboutFekraCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AboutFekraCardComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AboutFekraCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
