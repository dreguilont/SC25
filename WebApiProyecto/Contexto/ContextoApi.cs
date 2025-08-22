using Microsoft.EntityFrameworkCore;
using WebApiProyecto.Entidades;

namespace WebApiProyecto.Contexto
{
    public class ContextoApi : DbContext
    {
        public ContextoApi(DbContextOptions<ContextoApi> options) : base(options) { }

        public DbSet<Car> Cars { get; set; }
    }
}
