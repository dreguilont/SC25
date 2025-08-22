import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../shared/header.component';
import { FooterComponent } from '../shared/footer.component';
import { CarService } from '../../services/car.service';
import { Car } from '../../models/car.model';

@Component({
  selector: 'app-car-detail',
  standalone: true,
  imports: [CommonModule, HeaderComponent, FooterComponent],
  templateUrl: './car-detail.component.html',
  styleUrl: './car-detail.component.scss'
})
export class CarDetailComponent implements OnInit {
  car?: Car;
  loading = true;
  error = '';

  colorMap: { [key: string]: string } = {
    negro: '#000',
    blanco: '#fff',
    rojo: '#d32f2f',
    azul: '#1976d2',
    gris: '#757575',
    plata: '#c0c0c0',
    verde: '#388e3c',
    amarillo: '#fbc02d',
    naranja: '#ff9800',
    marrón: '#795548',
    beige: '#f5f5dc',
    dorado: '#ffd700',
    rosa: '#e91e63',
    violeta: '#8e24aa',
    celeste: '#81d4fa',
    burdeos: '#800000',
    cobre: '#b87333',
    mostaza: '#ffdb58',
    turquesa: '#40e0d0',
    lila: '#b39ddb',
    // ...añade más si lo necesitas
  };

  getColorCss(color: string | undefined): string {
    if (!color) return '#fff';
    const key = color.trim().toLowerCase();
    return this.colorMap[key] || color;
  }

  constructor(private route: ActivatedRoute, private carService: CarService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.carService.getCarById(id).subscribe({
      next: (car) => {
        this.car = car;
        this.loading = false;
      },
      error: () => {
        this.error = 'No se pudo cargar el coche.';
        this.loading = false;
      }
    });
  }
}
