import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-form',
  imports: [FormsModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css',
})
export class UserForm {
  // Email : géré par un signal (mise à jour manuelle via l'événement input)
  email = signal('');

  // Nom : two-way binding avec ngModel
  nom = '';

  onEmailInput(event: Event) {
    this.email.set((event.target as HTMLInputElement).value);
  }

  onSubmit() {
    console.log('Email :', this.email(), '| Nom :', this.nom);
  }
}
