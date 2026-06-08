namespace Synchronizer.API.Models
{
    public class SolicitudEntity
    {
        public Guid id { get; set; }
        public string name { get; set; } = "";
        public string type { get; set; } = "";
        public string payload { get; set; } = "";
        public string status { get; set; } = "";
        public string createdAt { get; set; } = "";
    }
}
