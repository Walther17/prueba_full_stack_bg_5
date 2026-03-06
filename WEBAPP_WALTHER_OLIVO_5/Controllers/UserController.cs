using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;
using WEBAPP_WALTHER_OLIVO_5.Models;

namespace WEBAPP_WALTHER_OLIVO_5.Controllers
{
    public class UserController : Controller
    {
        public readonly HttpClient _httpClient;
        public readonly string _url;
        public static List<User> _usersCreated = new List<User>();
        public static List<User> _usersDeleted = new List<User>();
        public UserController(HttpClient httpClient, IConfiguration configuration)
        {
            _httpClient = httpClient;
            _url = configuration["MyApiSettings:UrlUsers"];
        }
        public IActionResult Index()
        {
            return View();
        }

        [HttpGet("api/users")]
        public async Task<ActionResult<List<User>>> Get()
        {
           HttpResponseMessage resp = await _httpClient.GetAsync(_url);    
            if(!resp.IsSuccessStatusCode)
                return Ok(resp);
            List<User> users = new List<User>();
            users = await resp.Content.ReadFromJsonAsync<List<User>>();
            List<User> usersConcat = users.Concat(_usersCreated).ToList();
            List<User> usersFiltered = usersConcat.Where(u => !_usersDeleted.Any(d => d.Id == u.Id)).ToList();
            return Ok(usersFiltered);
        }

        [HttpPost("api/users")]
        public async Task<ActionResult<User>> Save(User user)
        {
            HttpResponseMessage resp = await _httpClient.GetAsync(_url);
            if (!resp.IsSuccessStatusCode)
                return Ok(resp);
            List<User> users = new List<User>();
            users = await resp.Content.ReadFromJsonAsync<List<User>>();
            int totalUsersLocales = _usersCreated.Count;
            int totalUsersApi = users.Count;
            user.Id = (_usersCreated.Count + users.Count) + 1;
            _usersCreated.Add(user);
            return Ok(user);
        }

        [HttpDelete("api/users")]
        public async Task<ActionResult<User>> Delete(User user)
        {
            _usersDeleted.Add(user);
            return Ok(user);
        }
    }
}
