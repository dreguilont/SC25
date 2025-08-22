import { Routes } from '@angular/router';
import { LandingPageComponent } from './components/landing-page/landing-page.component';
import { CarListComponent } from './components/car-list/car-list.component';
import { CarDetailComponent } from './components/car-detail/car-detail.component';
import { CarFormComponent } from './components/car-form/car-form.component';

export const routes: Routes = [
	{ path: '', component: LandingPageComponent },
	{ path: 'cars', component: CarListComponent },
	{ path: 'cars/create', component: CarFormComponent },
	{ path: 'cars/:id', component: CarDetailComponent },
	{ path: 'cars/:id/edit', component: CarFormComponent }
];
