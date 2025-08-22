import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Car } from '../models/car.model';

@Injectable({
  providedIn: 'root'
})
export class CarService {
  getAllCars(page: number, pageSize: number): Observable<{ items: Car[]; total: number }> {
    return this.http.get<{ items: Car[]; total: number }>(`${this.apiUrl}/paged?page=${page}&pageSize=${pageSize}`);
  }

  getCarsWithFilters(filters: any, page: number, pageSize: number): Observable<{ items: Car[]; total: number }> {
    const params = [];
    if (filters.brand) params.push(`brand=${encodeURIComponent(filters.brand)}`);
    if (filters.color) params.push(`color=${encodeURIComponent(filters.color)}`);
    if (filters.minPrice) params.push(`minPrice=${filters.minPrice}`);
    if (filters.maxPrice) params.push(`maxPrice=${filters.maxPrice}`);
    if (filters.horsePower) params.push(`horsePower=${filters.horsePower}`);
    if (filters.year) params.push(`year=${filters.year}`);
    params.push(`page=${page}`);
    params.push(`pageSize=${pageSize}`);
    const query = params.length ? '?' + params.join('&') : '';
    return this.http.get<{ items: Car[]; total: number }>(`${this.apiUrl}${query}`);
  }
  private apiUrl = 'https://localhost:7195/api/cars'; // Cambiado a HTTPS y puerto 7195

  constructor(private http: HttpClient) { }

  getFeaturedCars(): Observable<Car[]> {
    return this.http.get<Car[]>(`${this.apiUrl}/paged?page=1&pageSize=3`);
  }

  getCars(filters: any, page: number, pageSize: number): Observable<{ items: Car[]; total: number }> {
    const params = [];
    if (filters.brand) params.push(`brand=${encodeURIComponent(filters.brand)}`);
    if (filters.color) params.push(`color=${encodeURIComponent(filters.color)}`);
    if (filters.minPrice) params.push(`minPrice=${filters.minPrice}`);
    if (filters.maxPrice) params.push(`maxPrice=${filters.maxPrice}`);
    if (filters.horsePower) params.push(`horsePower=${filters.horsePower}`);
    if (filters.year) params.push(`year=${filters.year}`);
    params.push(`page=${page}`);
    params.push(`pageSize=${pageSize}`);
    const query = params.length ? '?' + params.join('&') : '';
    return this.http.get<{ items: Car[]; total: number }>(`${this.apiUrl}/paged${query}`);
  }

  getCarById(id: number): Observable<Car> {
    return this.http.get<Car>(`${this.apiUrl}/${id}`);
  }

  createCar(carDto: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}`, carDto);
  }

  updateCar(id: number, carDto: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, carDto);
  }

  deleteCar(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}
