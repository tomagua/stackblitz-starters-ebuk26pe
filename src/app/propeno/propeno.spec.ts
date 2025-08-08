import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Propeno } from './propeno';

describe('Propeno', () => {
  let component: Propeno;
  let fixture: ComponentFixture<Propeno>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Propeno]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Propeno);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
