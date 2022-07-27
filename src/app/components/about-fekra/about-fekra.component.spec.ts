import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutFekraComponent } from './about-fekra.component';

describe('AboutFekraComponent', () => {
  let component: AboutFekraComponent;
  let fixture: ComponentFixture<AboutFekraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AboutFekraComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AboutFekraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
