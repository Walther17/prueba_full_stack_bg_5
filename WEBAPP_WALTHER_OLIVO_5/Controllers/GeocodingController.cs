using Microsoft.AspNetCore.Mvc;
using WEBAPP_WALTHER_OLIVO_5.Models;
using static System.Runtime.InteropServices.JavaScript.JSType;

namespace WEBAPP_WALTHER_OLIVO_5.Controllers
{
    public class GeocodingController : Controller
    {
        public readonly HttpClient _httpClient;
        public readonly string _url;
        public readonly string _urlClima;
        public readonly int _count;
        public readonly string _language;
        public static List<User> _usersCreated = new List<User>();
        public static List<User> _usersDeleted = new List<User>();
        public GeocodingController(HttpClient httpClient, IConfiguration configuration)
        {
            _httpClient = httpClient;
            _url = configuration["MyApiSettings:UrlGeocoding"];
            _urlClima = configuration["MyApiSettings:UrlClima"];
            _language = configuration["MyApiSettings:Languaje"];
            _count =  int.Parse(configuration["MyApiSettings:TopCities"]);
        }
        public IActionResult Index()
        {
            return View();
        }

        [HttpGet("api/geocoding")]
        public async Task<ActionResult<List<Geocoding>>> Get(string city)
        {
            if (string.IsNullOrEmpty(_url))
                return BadRequest();
            string url = $"{_url}?name={city}&count={_count}&language={_language}&format=json";
            HttpResponseMessage resp = await _httpClient.GetAsync(url);
            if (!resp.IsSuccessStatusCode)
                return Ok(resp);
            Geocodings geocodings = new Geocodings();
            geocodings = await resp.Content.ReadFromJsonAsync<Geocodings>();
            //List<User> usersConcat = users.Concat(_usersCreated).ToList();
            //List<User> usersFiltered = usersConcat.Where(u => !_usersDeleted.Any(d => d.Id == u.Id)).ToList();
            return Ok(geocodings.results);
        }

        [HttpGet("api/geocoding/clima")]
        public async Task<ActionResult<List<Geocoding>>> GetClima(string lat, string longi)
        {
            if (string.IsNullOrEmpty(_url))
                return BadRequest();
            string url = $"{_urlClima}?latitude={lat}&longitude={longi}&current=temperature_2m,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=auto";
            HttpResponseMessage resp = await _httpClient.GetAsync(url);
            if (!resp.IsSuccessStatusCode)
                return Ok(resp);
            Temperature geocodings = new Temperature();
            geocodings = await resp.Content.ReadFromJsonAsync<Temperature>();
            //List<User> usersConcat = users.Concat(_usersCreated).ToList();
            //List<User> usersFiltered = usersConcat.Where(u => !_usersDeleted.Any(d => d.Id == u.Id)).ToList();
            return Ok(geocodings);
        }

    }
}
