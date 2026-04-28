import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StudentListComponent } from './student/component';

@Component({
  selector: 'app-root',
imports: [
    StudentListComponent,
    RouterOutlet
  ],  templateUrl: './app.html',
  styleUrl: './app.css',
  standalone:true
})
export class App {
  protected readonly title = signal('atlasfront');
}
