import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../shared/header.component';
import { FooterComponent } from '../shared/footer.component';
import { CarService } from '../../services/car.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CreateCarDto, UpdateCarDto } from '../../models/car-dto.model';

@Component({
  selector: 'app-car-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HeaderComponent, FooterComponent],
  templateUrl: './car-form.component.html',
  styleUrl: './car-form.component.scss'
})
export class CarFormComponent implements OnInit {
  carForm!: FormGroup;
  isEdit = false;
  carId?: number;
  loading = false;
  error = '';

  constructor(
    private fb: FormBuilder,
    private carService: CarService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.carId = Number(this.route.snapshot.paramMap.get('id'));
    this.isEdit = !!this.carId;
    this.carForm = this.fb.group({
      brand: ['', Validators.required],
      model: ['', Validators.required],
      color: ['', Validators.required],
      horsePower: [null, [Validators.required, Validators.min(1)]],
      doors: [null, [Validators.required, Validators.min(2)]],
      seats: [null, [Validators.required, Validators.min(1)]],
      year: [null, [Validators.required, Validators.min(1900)]],
      price: [null, [Validators.required, Validators.min(0)]],
      licensePlate: ['', Validators.required]
    });
    if (this.isEdit) {
      this.loading = true;
      this.carService.getCarById(this.carId!).subscribe({
        next: (car) => {
          this.carForm.patchValue(car);
          this.loading = false;
        },
        error: () => {
          this.error = 'No se pudo cargar el coche.';
          this.loading = false;
        }
      });
    }
  }

  onSubmit(): void {
    if (this.carForm.invalid) return;
    this.loading = true;
    const carDto = this.carForm.value;
    if (this.isEdit) {
      this.carService.updateCar(this.carId!, carDto as UpdateCarDto).subscribe({
        next: () => this.router.navigate(['/cars']),
        error: () => {
          this.error = 'No se pudo actualizar el coche.';
          this.loading = false;
        }
      });
    } else {
      this.carService.createCar(carDto as CreateCarDto).subscribe({
        next: () => this.router.navigate(['/cars']),
        error: () => {
          this.error = 'No se pudo crear el coche.';
          this.loading = false;
        }
      });
    }
  }
}
