import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StudentListComponent } from './student/component';
import { Home } from './home/home';
import { Prof } from './prof/prof';
import { Projet } from './projet/projet';


@Component({
  selector: 'app-root',
imports: [
    RouterOutlet
  ],  templateUrl: './app.html',
  styleUrl: './app.css',
  standalone:true
})
export class App {
  protected readonly title = signal('atlasfront');
}
