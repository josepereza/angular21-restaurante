import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Servicio {
  icon: string;
  titulo: string;
  descripcion: string;
}

@Component({
  selector: 'app-servicios',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './servicios.html',
  styleUrl: './servicios.css'
})
export class ServiciosComponent {
  servicios: Servicio[] = [
    {
      icon: '🍽️',
      titulo: 'Feine Küche',
      descripcion: 'Kulinarische Meisterwerke unserer preisgekrönten Köche, zubereitet mit frischen, lokalen Zutaten.'
    },
    {
      icon: '🍷',
      titulo: 'Weinauswahl',
      descripcion: 'Eine exklusive Auswahl an erstklassigen Weinen aus den renommiertsten Regionen der Welt.'
    },
    {
      icon: '🎉',
      titulo: 'Veranstaltungen',
      descripcion: 'Perfekte Location für private Feiern, Firmenanlässe und romantische Dinner.'
    },
    {
      icon: '🚗',
      titulo: 'Parkplatz',
      descripcion: 'Kostenloser Parkservice und valet parking für unsere geschätzten Gäste.'
    }
  ];
}