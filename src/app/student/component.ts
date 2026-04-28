import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MyfilterPipe }  from '../myfilter-pipe';
// L'interface qui sert de modèle
export interface Student {
  id: number;
  Name: string;
  gender: string;
  email: string;
  resultat: string;
}

@Component({
  selector: 'app-student-list',
  standalone: true, // Utilisation du mode Standalone (Angular moderne)
  imports: [CommonModule, MyfilterPipe],
  templateUrl: './component.html',
  styleUrls: ['./component.css']
})



export class StudentListComponent {
  
  // On utilise l'interface Student pour typer notre tableau
  students: Student[] = [
    { id: 1, Name: 'Jean', gender: 'F', email: 'jean@example.com', resultat :  'E' },
    { id: 2, Name: 'Sophie', gender: 'M', email: 'sophie@example.com', resultat :  'v' },
    { id: 3, Name: 'Ali', gender: 'M', email: 'ali@example.com', resultat :  'R' }
  ];

  constructor() {}

  // Méthode pour supprimer un étudiant de la liste
  deleteStudent(id: number): void {
    this.students = this.students.filter(s => s.id !== id);
    console.log(`Étudiant avec l'ID ${id} supprimé`);
  }
  ajoutStudent(id:number,Name:string , gender:string , email : string , resultat : string ){
    this.students.push({id,Name,gender , email , resultat})
  }
}