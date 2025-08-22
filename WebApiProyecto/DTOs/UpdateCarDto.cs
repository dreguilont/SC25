using System.ComponentModel.DataAnnotations;
using WebApiProyecto.Utilidades.ValidationAttributes;

namespace WebApiProyecto.DTOs
{
    public class UpdateCarDto
    {
        [Required]
        public int Id { get; set; }

        [Required]
        [StringLength(100)]
        public string Brand { get; set; }

        [Required]
        [StringLength(100)]
        public string Model { get; set; }

        [Required]
        [StringLength(50)]
        public string Color { get; set; }

        [Range(1, 2000)]
        public int HorsePower { get; set; }

        [Range(2, 5)]
        public int Doors { get; set; }

        [Range(2, 9)]
        public int Seats { get; set; }

        [Range(1900, 2100)]
        public int Year { get; set; }

        [Range(0, double.MaxValue)]
        public decimal Price { get; set; }

        [Required]
        [StringLength(10)]
        [LicensePlateUnique]
        public string LicensePlate { get; set; }
    }
}
