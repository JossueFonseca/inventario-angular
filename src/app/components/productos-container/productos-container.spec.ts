import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductosContainer } from './productos-container';

describe('ProductosContainer', () => {
  let component: ProductosContainer;
  let fixture: ComponentFixture<ProductosContainer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductosContainer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductosContainer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
