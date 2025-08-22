export interface CreateCarDto {
  brand: string;
  model: string;
  color: string;
  horsePower: number;
  doors: number;
  seats: number;
  year: number;
  price: number;
  licensePlate: string;
}

export interface UpdateCarDto {
  brand: string;
  model: string;
  color: string;
  horsePower: number;
  doors: number;
  seats: number;
  year: number;
  price: number;
  licensePlate: string;
}
