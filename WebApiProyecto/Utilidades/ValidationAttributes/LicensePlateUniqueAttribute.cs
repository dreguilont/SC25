using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text.RegularExpressions;
using WebApiProyecto.Contexto;
using WebApiProyecto.Entidades;

namespace WebApiProyecto.Utilidades.ValidationAttributes
{
    public class LicensePlateUniqueAttribute : ValidationAttribute
    {
        protected override ValidationResult IsValid(object value, ValidationContext validationContext)
        {
            var licensePlate = value as string;
            if (string.IsNullOrEmpty(licensePlate)) return ValidationResult.Success;

            // Validación de formato español: 4 números + 3 letras (sin vocales ni Ñ)
            var regex = new Regex("^[0-9]{4}[B-DF-HJ-NP-TV-Z]{3}$", RegexOptions.IgnoreCase);
            if (!regex.IsMatch(licensePlate))
            {
                return new ValidationResult("License plate format must be 4 digits followed by 3 consonant letters (e.g., 1234BCD), as per Spanish standard.");
            }

            var context = (ContextoApi)validationContext.GetService(typeof(ContextoApi));
            var exists = context.Cars.Any(c => c.LicensePlate == licensePlate);
            if (exists)
            {
                return new ValidationResult("License plate must be unique.");
            }
            return ValidationResult.Success;
        }
    }
}
