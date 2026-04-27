import { Component } from '@angular/core';
import { NavbarComponent } from './components/navbar';
import { HeroComponent } from './components/hero';
import { ServiciosComponent } from './components/servicios';
import { AccionComponent } from './components/accion';
import { ContactoComponent } from './components/contacto';
import { FooterComponent } from './components/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroComponent,
    ServiciosComponent,
    AccionComponent,
    ContactoComponent,
    FooterComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}