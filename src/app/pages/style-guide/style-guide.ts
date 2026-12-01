import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Vehicle } from '../../core/models/vehicle';
import { VehicleCard } from '../../shared/vehicle-card/vehicle-card';

interface Swatch {
  name: string;
  token: string;
  value: string;
}

interface Contrast {
  pair: string;
  ratio: string;
  level: string;
}

interface TypeSample {
  key: string;
  name: string;
  font: string;
  meta: string;
  text: string;
}

interface SpacingStep {
  token: string;
  px: number;
}

@Component({
  selector: 'app-style-guide',
  imports: [RouterLink, VehicleCard],
  templateUrl: './style-guide.html',
  styleUrl: './style-guide.scss',
})
export class StyleGuide {
  // Paleta cromática fiel al Briefing del Cliente (verde carreras, burdeos, cuero, cromados, latón)
  readonly swatches: Swatch[] = [
    { name: 'British Racing Green', token: '$color-racing-green', value: '#0b3d2e' },
    { name: 'Burdeos clásico', token: '$color-burgundy', value: '#7b1e2b' },
    { name: 'Cuero cognac', token: '$color-leather', value: '#8b5a2b' },
    { name: 'Cuero envejecido', token: '$color-leather-dark', value: '#543315' },
    { name: 'Cromado brillante', token: '$color-chrome', value: '#e2e8f0' },
    { name: 'Cromado satinado', token: '$color-chrome-dark', value: '#94a3b8' },
    { name: 'Latón / Oro vintage', token: '$color-accent', value: '#c9a227' },
    { name: 'Fondo chasis', token: '$color-bg', value: '#141614' },
    { name: 'Superficie elevada', token: '$color-surface-raised', value: '#1e2320' },
    { name: 'Pergamino (Texto)', token: '$color-text', value: '#ede3d0' },
    { name: 'Texto atenuado', token: '$color-text-muted', value: '#a89f8d' },
    { name: 'Borde carbón', token: '$color-border', value: '#3a4038' },
  ];

  readonly contrasts: Contrast[] = [
    { pair: 'Texto sobre fondo', ratio: '14.29:1', level: 'AAA' },
    { pair: 'Texto atenuado sobre fondo', ratio: '6.94:1', level: 'AA' },
    { pair: 'Dorado sobre fondo', ratio: '7.52:1', level: 'AAA' },
    { pair: 'Fondo sobre dorado (botón)', ratio: '7.52:1', level: 'AAA' },
    { pair: 'Texto sobre verde carreras', ratio: '9.59:1', level: 'AAA' },
    { pair: 'Burdeos sobre fondo', ratio: '6.92:1', level: 'AA' },
  ];

  readonly typeSamples: TypeSample[] = [
    {
      key: 'display',
      name: 'Display',
      font: 'Marcellus',
      meta: '3.4rem · portada',
      text: 'Concentración Histórica Classic Motor',
    },
    {
      key: 'h1',
      name: 'Título 1',
      font: 'Marcellus',
      meta: '2rem',
      text: 'Itinerario',
    },
    {
      key: 'h2',
      name: 'Título 2',
      font: 'Marcellus',
      meta: '1.5rem',
      text: 'Vehículos destacados',
    },
    {
      key: 'body',
      name: 'Cuerpo',
      font: 'Jost',
      meta: '1rem · 1.6',
      text: 'Tres jornadas de regularidad, patrimonio y motor clásico.',
    },
    {
      key: 'eyebrow',
      name: 'Etiqueta',
      font: 'IBM Plex Mono',
      meta: '0.72rem · 0.22em',
      text: 'Programa oficial',
    },
    {
      key: 'mono',
      name: 'Dato',
      font: 'IBM Plex Mono',
      meta: '0.88rem',
      text: '21 – 23 de mayo de 2027',
    },
  ];

  readonly spacing: SpacingStep[] = [
    { token: '$space-1', px: 4 },
    { token: '$space-2', px: 8 },
    { token: '$space-3', px: 16 },
    { token: '$space-4', px: 24 },
    { token: '$space-5', px: 40 },
    { token: '$space-6', px: 64 },
  ];

  readonly sampleVehicle: Vehicle = {
    id: 5,
    name: 'Stratos HF',
    brand: 'Lancia',
    year: 1973,
    category: 'Rally',
    power: 190,
    engine: '2.4 L Dino V6',
    history:
      'El primer coche diseñado específicamente para ganar rallyes. Encadenó tres títulos mundiales de constructores entre 1974 y 1976.',
    image: 'images/vehicles/lancia-stratos.jpg',
    featured: true,
  };
}
