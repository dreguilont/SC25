import { Component } from '@angular/core';
import { CarService } from '../../services/car.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../shared/header.component';
import { FooterComponent } from '../shared/footer.component';

@Component({
  selector: 'app-confirm-delete',
  standalone: true,
  imports: [CommonModule, HeaderComponent, FooterComponent],
  templateUrl: './confirm-delete.component.html',
  styleUrl: './confirm-delete.component.scss'
})
export class ConfirmDeleteComponent {
  carId?: number;
  loading = false;
  error = '';

  constructor(private carService: CarService, private route: ActivatedRoute, private router: Router) {
    this.carId = Number(this.route.snapshot.paramMap.get('id'));
  }

  confirmDelete(): void {
    if (!this.carId) return;
    this.loading = true;
    this.carService.deleteCar(this.carId).subscribe({
      next: () => this.router.navigate(['/cars']),
      error: () => {
        this.error = 'No se pudo borrar el coche.';
        this.loading = false;
      }
    });
  }
}
