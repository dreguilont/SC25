import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarService } from '../../services/car.service';
import { Car } from '../../models/car.model';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '../shared/header.component';
import { FooterComponent } from '../shared/footer.component';

@Component({
  selector: 'app-car-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HeaderComponent, FooterComponent],
  templateUrl: './car-list.component.html',
  styleUrl: './car-list.component.scss'
})
export class CarListComponent implements OnInit {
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

  getColorCss(color: string): string {
    if (!color) return '#fff';
    const key = color.trim().toLowerCase();
    return this.colorMap[key] || color;
  }
  cars: Car[] = [];
  loading = true;
  error = '';

  // Filtros
  brand = '';
  color = '';
  minPrice?: number;
  maxPrice?: number;
  horsePower?: number;
  year?: number;

  // Paginación
  page = 1;
  pageSize = 6;
  pageSizeOptions = [3, 6, 9, 12, 15, 18, 21, 24];
  total = 0;
  pages: number[] = [];

  constructor(private carService: CarService) {}

  ngOnInit(): void {
    console.log('CarListComponent ngOnInit: llamando a getCars()');
    this.getCars();
  }

  getCars(): void {
    this.loading = true;
    const hasFilter = !!(this.brand || this.color || this.minPrice || this.maxPrice || this.horsePower || this.year);
    if (hasFilter) {
      const filters: any = {
        brand: this.brand,
        color: this.color,
        minPrice: this.minPrice,
        maxPrice: this.maxPrice,
        horsePower: this.horsePower,
        year: this.year
      };
      console.log('Llamando a getCarsWithFilters con filtros:', filters, 'page:', this.page, 'pageSize:', this.pageSize);
      this.carService.getCarsWithFilters(filters, this.page, this.pageSize).subscribe({
        next: (result: any) => {
          console.log('Respuesta de la API (con filtros):', result);
          if (Array.isArray(result)) {
            this.total = result.length;
            // Si hay menos de 3 resultados, mostrar todos en la primera página
            this.pages = Array.from({ length: Math.ceil(this.total / this.pageSize) }, (_, i) => i + 1);
            const start = (this.page - 1) * this.pageSize;
            const end = start + this.pageSize;
            this.cars = result.slice(start, end);
          } else if (result && Array.isArray(result.items)) {
            this.cars = result.items;
            this.total = result.total ?? result.items.length;
            this.pages = Array.from({ length: Math.ceil(this.total / this.pageSize) }, (_, i) => i + 1);
          } else {
            this.cars = [];
            this.total = 0;
            this.pages = [];
          }
          this.loading = false;
        },
        error: (err) => {
          console.error('Error al cargar coches con filtros:', err);
          this.error = 'No se pudieron cargar los coches.';
          this.loading = false;
        }
      });
    } else {
      console.log('Llamando a getAllCars sin filtros, page:', this.page, 'pageSize:', this.pageSize);
      this.carService.getAllCars(this.page, this.pageSize).subscribe({
        next: (result: any) => {
          console.log('Respuesta de la API (sin filtros):', result);
          if (Array.isArray(result)) {
            this.cars = result;
            this.total = result.length;
          } else {
            this.cars = result.items;
            this.total = result.total;
          }
          this.pages = Array.from({ length: Math.ceil(this.total / this.pageSize) }, (_, i) => i + 1);
          this.loading = false;
        },
        error: (err) => {
          console.error('Error al cargar coches sin filtros:', err);
          this.error = 'No se pudieron cargar los coches.';
          this.loading = false;
        }
      });
    }
  }

  onFilterChange(): void {
    this.page = 1;
    // Solo aplicar filtros si hay al menos un campo rellenado
    const hasFilter = !!(this.brand || this.color || this.minPrice || this.maxPrice || this.horsePower || this.year);
    if (hasFilter) {
      this.getCars();
    } else {
      // Si no hay filtros, mostrar todos los coches
      this.brand = '';
      this.color = '';
      this.minPrice = undefined;
      this.maxPrice = undefined;
      this.horsePower = undefined;
      this.year = undefined;
      this.getCars();
    }
  }

  onPageChange(newPage: number): void {
    this.page = newPage;
    this.getCars();
  }

  onPageSizeChange(newSize: number): void {
    this.pageSize = newSize;
    this.page = 1;
    this.getCars();
  }
}
