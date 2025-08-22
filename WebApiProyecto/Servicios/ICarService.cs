using System.Collections.Generic;
using WebApiProyecto.DTOs;

namespace WebApiProyecto.Servicios
{
    public interface ICarService
    {
        IEnumerable<CarDto> GetAll(string brand = null, string color = null, decimal? minPrice = null, decimal? maxPrice = null, int? horsePower = null, int? year = null, int page = 1, int pageSize = 10);
        CarDto GetById(int id);
        void Create(CreateCarDto carDto);
        void Update(UpdateCarDto carDto);
        void Delete(int id);
    }
}
