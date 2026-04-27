import { Routes } from '@angular/router';
import { HeroComponent } from './components/hero';
import { ServiciosComponent } from './components/servicios';
import { AccionComponent } from './components/accion';
import { ContactoComponent } from './components/contacto';
import { FooterComponent } from './components/footer';

export const routes: Routes = [
  {
    path: '',
    children: [
      { path: '', redirectTo: 'hero', pathMatch: 'full' },
      { path: 'hero', component: HeroComponent },
      { path: 'servicios', component: ServiciosComponent },
      { path: 'accion', component: AccionComponent },
      { path: 'contacto', component: ContactoComponent },
      { path: 'footer', component: FooterComponent }
    ]
  }
];