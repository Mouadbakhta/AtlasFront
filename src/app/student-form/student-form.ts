import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Obligatoire pour les formulaires

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-form.component.html'
})
export class StudentFormComponent {
  // Ici la logique de ton nouveau formulaire
  onSubmit(formData: any) {
    console.log('Formulaire envoyé !', formData);
  }
}