import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutFekraTabComponent } from './about-fekra-tab.component';

describe('AboutFekraTabComponent', () => {
  let component: AboutFekraTabComponent;
  let fixture: ComponentFixture<AboutFekraTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AboutFekraTabComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AboutFekraTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
