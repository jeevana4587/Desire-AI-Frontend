import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-image-customiser',
  standalone: true,
  templateUrl: './image-customiser.html',
  styleUrls: ['./image-customiser.css'],
  imports: [CommonModule]
})
export class ImageCustomiserComponent {
  @Input() image: string = '';
  @Output() imageChange:  EventEmitter<string> = new EventEmitter<string>();

  onImageSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.imageChange.emit(reader.result as string);  // send image to parent
      };
      reader.readAsDataURL(file);
    }
  }
}
