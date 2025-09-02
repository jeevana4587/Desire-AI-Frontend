import { Component, signal } from '@angular/core';
import { CustomisationSidebarComponent } from './modules/customisation/customisation-sidebar/customisation-sidebar'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CustomisationSidebarComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('Desire-AI');
}
