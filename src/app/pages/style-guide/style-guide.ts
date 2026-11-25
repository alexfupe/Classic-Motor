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
  readonly swatches: Swatch[] = [
    { name: 'Fondo', token: '$color-bg', value: '#141614' },
    { name: 'Superficie', token: '$color-surface', value: '#0b3d2e' },
    { name: 'Superficie elevada', token: '$color-surface-raised', value: '#1e2320' },
    { name: 'Acento', token: '$color-accent', value: '#c9a227' },
    { name: 'Acento hover', token: '$color-accent-hover', value: '#e0b83a' },
    { name: 'Peligro', token: '$color-danger', value: '#7b1e2b' },
    { name: 'Peligro suave', token: '$color-danger-soft', value: '#d98a91' },
    { name: 'Texto', token: '$color-text', value: '#ede3d0' },
    { name: 'Texto atenuado', token: '$color-text-muted', value: '#a89f8d' },
    { name: 'Borde', token: '$color-border', value: '#3a4038' },
  ];

  readonly contrasts: Contrast[] = [
    { pair: 'Texto sobre fondo', ratio: '14.29:1', level: 'AAA' },
    { pair: 'Texto atenuado sobre fondo', ratio: '6.94:1', level: 'AA' },
    { pair: 'Dorado sobre fondo', ratio: '7.52:1', level: 'AAA' },
    { pair: 'Fondo sobre dorado (botón)', ratio: '7.52:1', level: 'AAA' },
    { pair: 'Texto sobre verde', ratio: '9.59:1', level: 'AAA' },
    { pair: 'Error sobre fondo', ratio: '6.92:1', level: 'AA' },
  ];

  readonly typeSamples: TypeSample[] = [
    {
      key: 'display',
      name: 'Display',
      font: 'Marcellus',
      meta: '3.4rem · portada',
      text: 'I Rally & Concentración Histórica',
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
    image: '/images/vehicles/lancia-stratos.jpg',
    featured: true,
  };
}
