using System.Collections.Generic;
using System.Linq;
using WebApiProyecto.Entidades;
using WebApiProyecto.Contexto;
using WebApiProyecto.DTOs;

namespace WebApiProyecto.Servicios
{
    public class CarServiceDb : ICarService
    {
        private readonly ContextoApi _context;

        public CarServiceDb(ContextoApi context)
        {
            _context = context;
        }

        public IEnumerable<CarDto> GetAll(string brand = null, string color = null, decimal? minPrice = null, decimal? maxPrice = null, int? horsePower = null, int? year = null, int page = 1, int pageSize = 10)
        {
            var query = _context.Cars.AsQueryable();
            if (!string.IsNullOrEmpty(brand)) query = query.Where(c => c.Brand == brand);
            if (!string.IsNullOrEmpty(color)) query = query.Where(c => c.Color == color);
            if (minPrice.HasValue) query = query.Where(c => c.Price >= minPrice.Value);
            if (maxPrice.HasValue) query = query.Where(c => c.Price <= maxPrice.Value);
            if (horsePower.HasValue) query = query.Where(c => c.HorsePower == horsePower.Value);
            if (year.HasValue) query = query.Where(c => c.Year == year.Value);
            return query.Skip((page - 1) * pageSize).Take(pageSize)
                .Select(c => new CarDto {
                    Id = c.Id,
                    Brand = c.Brand,
                    Model = c.Model,
                    Color = c.Color,
                    HorsePower = c.HorsePower,
                    Doors = c.Doors,
                    Seats = c.Seats,
                    Year = c.Year,
                    Price = c.Price,
                    LicensePlate = c.LicensePlate
                }).ToList();
        }

        public CarDto GetById(int id)
        {
            var c = _context.Cars.Find(id);
            if (c == null) return null;
            return new CarDto {
                Id = c.Id,
                Brand = c.Brand,
                Model = c.Model,
                Color = c.Color,
                HorsePower = c.HorsePower,
                Doors = c.Doors,
                Seats = c.Seats,
                Year = c.Year,
                Price = c.Price,
                LicensePlate = c.LicensePlate
            };
        }

        public void Create(CreateCarDto carDto)
        {
            var car = new Car {
                Brand = carDto.Brand,
                Model = carDto.Model,
                Color = carDto.Color,
                HorsePower = carDto.HorsePower,
                Doors = carDto.Doors,
                Seats = carDto.Seats,
                Year = carDto.Year,
                Price = carDto.Price,
                LicensePlate = carDto.LicensePlate
            };
            _context.Cars.Add(car);
            _context.SaveChanges();
        }

        public void Update(UpdateCarDto carDto)
        {
            var car = _context.Cars.Find(carDto.Id);
            if (car == null) return;
            car.Brand = carDto.Brand;
            car.Model = carDto.Model;
            car.Color = carDto.Color;
            car.HorsePower = carDto.HorsePower;
            car.Doors = carDto.Doors;
            car.Seats = carDto.Seats;
            car.Year = carDto.Year;
            car.Price = carDto.Price;
            car.LicensePlate = carDto.LicensePlate;
            _context.Cars.Update(car);
            _context.SaveChanges();
        }

        public void Delete(int id)
        {
            var car = _context.Cars.Find(id);
            if (car != null)
            {
                _context.Cars.Remove(car);
                _context.SaveChanges();
            }
        }
    }
}
