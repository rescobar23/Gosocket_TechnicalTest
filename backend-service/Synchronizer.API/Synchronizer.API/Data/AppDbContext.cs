using Microsoft.EntityFrameworkCore;
using Synchronizer.API.Models;

namespace Synchronizer.API.Data
{
    public class AppDbContext: DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options): base(options)
        {
        }
        public DbSet<SolicitudEntity> Solicitudes => Set<SolicitudEntity>();
    }
}
