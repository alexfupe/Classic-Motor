import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Vehicle } from '../../core/models/vehicle';
import { VehicleCard } from './vehicle-card';

const vehicle: Vehicle = {
  id: 1,
  name: 'Escort RS 1600',
  brand: 'Ford',
  year: 1970,
  category: 'Rally',
  power: 120,
  engine: '1.6 BDA 16v',
  history: 'Homologado para el Grupo 2.',
  image: '/images/vehicles/ford-escort-rs1600.jpg',
  featured: true,
};

describe('VehicleCard', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VehicleCard],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('muestra la ficha técnica y enlaza con el detalle', async () => {
    const fixture = TestBed.createComponent(VehicleCard);
    fixture.componentRef.setInput('vehicle', vehicle);
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('.vehicle-card__name')?.textContent).toContain(
      'Ford Escort RS 1600',
    );
    expect(element.querySelector('.vehicle-card__value')?.textContent).toContain('120 CV');
    expect(element.querySelector('.vehicle-card__link')?.getAttribute('href')).toBe('/catalogo/1');
    expect(element.querySelector('img')?.getAttribute('alt')).toBe('Ford Escort RS 1600 de 1970');
  });

  it('carga la imagen en diferido salvo cuando es prioritaria', async () => {
    const fixture = TestBed.createComponent(VehicleCard);
    fixture.componentRef.setInput('vehicle', vehicle);
    await fixture.whenStable();

    const image = fixture.nativeElement.querySelector('img') as HTMLImageElement;
    expect(image.getAttribute('loading')).toBe('lazy');

    fixture.componentRef.setInput('priority', true);
    await fixture.whenStable();
    expect(image.getAttribute('loading')).toBe('eager');
    expect(image.getAttribute('fetchpriority')).toBe('high');
  });
});
