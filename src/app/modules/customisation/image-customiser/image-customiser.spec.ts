import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImageCustomiser } from './image-customiser';

describe('ImageCustomiser', () => {
  let component: ImageCustomiser;
  let fixture: ComponentFixture<ImageCustomiser>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImageCustomiser]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImageCustomiser);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
