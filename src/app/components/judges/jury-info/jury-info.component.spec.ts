import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JuryInfoComponent } from './jury-info.component';

describe('JurieInfoComponent', () => {
  let component: JuryInfoComponent;
  let fixture: ComponentFixture<JuryInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [JuryInfoComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(JuryInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
