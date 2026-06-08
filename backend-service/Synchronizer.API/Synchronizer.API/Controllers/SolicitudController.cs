using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Synchronizer.API.Data;
using Synchronizer.API.Models;
using System.Text.Json;

namespace Synchronizer.API.Controllers
{
    [Route("api/solicitudes")]
    [ApiController]
    public class SolicitudController : ControllerBase
    {
        private readonly AppDbContext appDbContext;

        public SolicitudController(AppDbContext db)
        {
            appDbContext = db;            
        }

        [HttpPost]
        public IActionResult Post(SolicitudEntity entity)
        {
            appDbContext.Solicitudes.Add(entity);
            appDbContext.SaveChanges();
            return Ok();
        }

        [HttpGet]
        public IActionResult Get() {
            return Ok(appDbContext.Solicitudes.ToList());
        }
    }
}
