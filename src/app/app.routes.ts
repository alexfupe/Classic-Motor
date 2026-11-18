import { Routes } from "@angular/router";
import { Home } from "./pages/home/home";
import { Catalog } from "./pages/catalog/catalog";
import { Itinerary } from "./pages/itinerary/itinerary";
import { Register } from "./pages/register/register";
import { StyleGuide } from "./pages/style-guide/style-guide";

export const routes: Routes = [
    { path: '', component: Home, title: 'Inicio - Rally Classic Motor'},
    { path: 'catalogo', component: Catalog, title: 'Catálogo - Rally Classic Motor' },
    { path: 'itinerario', component: Itinerary, title: 'Itinerario - Rally Classic Motor' },
    { path: 'registro', component: Register, title: 'Registro - Rally Classic Motor' },
    { path: 'guia-estilo', component: StyleGuide, title: 'Guía de estilo - Rally Classic Motor' },
    { path: '**', redirectTo: ''}
    
];


