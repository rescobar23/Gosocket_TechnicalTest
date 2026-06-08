using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Synchronizer.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ConnectionController : ControllerBase
    {
        public IActionResult Get()
        {
            return Ok("Conexión API exitosa!");
        }
    }
}
