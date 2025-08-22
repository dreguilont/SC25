import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CarService } from '../../services/car.service';
import { Car } from '../../models/car.model';
import { HeaderComponent } from '../shared/header.component';
import { FooterComponent } from '../shared/footer.component';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent],
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.scss'
})
export class LandingPageComponent implements OnInit {
  currentIndex = 0;
  intervalId: any;

  nextCar() {
    if (this.featuredCars.length === 0) return;
    this.currentIndex = (this.currentIndex + 1) % this.featuredCars.length;
  }

  prevCar() {
    if (this.featuredCars.length === 0) return;
    this.currentIndex = (this.currentIndex - 1 + this.featuredCars.length) % this.featuredCars.length;
  }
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
  featuredCars: Car[] = [];
  loading = true;
  error = '';

  constructor(private carService: CarService) {}

  ngOnInit(): void {
    this.carService.getFeaturedCars().subscribe({
      next: (cars: Car[]) => {
        this.featuredCars = cars;
        this.loading = false;
        this.currentIndex = 0;
        this.startAutoSlide();
      },
      error: () => {
        this.error = 'No se pudieron cargar los coches destacados.';
        this.loading = false;
      }
    });
  }

  startAutoSlide() {
    if (this.intervalId) clearInterval(this.intervalId);
    this.intervalId = setInterval(() => {
      this.nextCar();
    }, 3000);
  }

  ngOnDestroy(): void {
    if (this.intervalId) clearInterval(this.intervalId);
  }
  }
// ...existing code...
