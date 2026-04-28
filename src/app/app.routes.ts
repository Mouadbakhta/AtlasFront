import { Routes } from '@angular/router';
import { StudentListComponent } from './student/component';
import { Home } from './home/home';
import { Prof } from './prof/prof';
import { Projet } from './projet/projet';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'prof', component: Prof },     // URL: /prof
  { path: 'projet', component: Projet }  // URL: /projet
];
