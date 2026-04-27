import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css'
})
export class ContactoComponent {
  formulario = {
    nombre: '',
    email: '',
    telefono: '',
    fecha: '',
    personas: 2,
    mensaje: ''
  };

  onSubmit() {
    console.log('Formulario enviado:', this.formulario);
    alert('Vielen Dank für Ihre Anfrage! Wir werden uns in Kürze bei Ihnen melden.');
  }
}