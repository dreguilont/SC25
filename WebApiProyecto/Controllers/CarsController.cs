using Microsoft.AspNetCore.Mvc;
using WebApiProyecto.DTOs;
using WebApiProyecto.Servicios;

namespace WebApiProyecto.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CarsController : ControllerBase
    {
        private readonly ICarService _carService;

        public CarsController(ICarService carService)
        {
            _carService = carService;
        }

        [HttpGet]
        public IActionResult GetAll([FromQuery] string? brand, [FromQuery] string? color, [FromQuery] decimal? minPrice, [FromQuery] decimal? maxPrice, [FromQuery] int? horsePower, [FromQuery] int? year, [FromQuery] int page = 1, [FromQuery] int pageSize = 10)
        {
            // Normaliza los strings vacíos a null
            brand = string.IsNullOrWhiteSpace(brand) ? null : brand;
            color = string.IsNullOrWhiteSpace(color) ? null : color;

            // Validación: al menos un filtro debe estar presente
            if (brand == null && color == null && !minPrice.HasValue && !maxPrice.HasValue && !horsePower.HasValue && !year.HasValue)
            {
                return BadRequest(new {
                    error = "Debes proporcionar al menos un filtro (brand, color, minPrice, maxPrice, horsePower, year)."
                });
            }
            var cars = _carService.GetAll(brand, color, minPrice, maxPrice, horsePower, year, page, pageSize);
            return Ok(cars);
        }

        [HttpGet("paged")]
        public IActionResult GetPaged([FromQuery] int page = 1, [FromQuery] int pageSize = 10)
        {
            var cars = _carService.GetAll(null, null, null, null, null, null, page, pageSize);
            return Ok(cars);
        }

        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            var car = _carService.GetById(id);
            if (car == null) return NotFound();
            return Ok(car);
        }

        [HttpPost]
        public IActionResult Create([FromBody] CreateCarDto carDto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);
            _carService.Create(carDto);
            return Ok();
        }

        [HttpPut("{id}")]
        public IActionResult Update(int id, [FromBody] UpdateCarDto carDto)
        {
            if (id != carDto.Id) return BadRequest();
            if (!ModelState.IsValid) return BadRequest(ModelState);
            _carService.Update(carDto);
            return NoContent();
        }

        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            _carService.Delete(id);
            return NoContent();
        }
    }
}
