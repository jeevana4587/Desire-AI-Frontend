import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomisationSidebarComponent } from './customisation-sidebar';

describe('CustomisationSidebar', () => {
  let component: CustomisationSidebarComponent;
  let fixture: ComponentFixture<CustomisationSidebarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomisationSidebarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CustomisationSidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
