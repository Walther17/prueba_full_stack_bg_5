namespace WEBAPP_WALTHER_OLIVO_5.Models
{
    public class Geocoding
    {
        public long id {  get; set; }
        public string name { get; set; }
        public decimal latitude { get; set; }
        public decimal longitude { get; set; }
        //public long elevation { get; set; }
        public string feature_code { get; set; }
        public string country_code { get; set; }
        public long admin1_id { get; set; }
        public long admin2_id { get; set; }
        public long admin3_id { get; set; }
        public string timezone { get; set; }
        public long population { get; set; }
        public long country_id { get; set; }
        public string country { get; set; }
        public string admin1 { get; set; }
        public string admin2 { get; set; }
        public string admin3 { get; set; }
    }

    public class Geocodings
    {
        public List<Geocoding> results { get; set; }
    }

    public class Temperature
    {
        public CurrentUnits current_units { get; set; }
        public Current current { get; set; }
    }

    public class CurrentUnits
    {
        public string time { get; set; }
        public string interval { get; set; }
        public string temperature_2m { get; set; }
        public string wind_speed_10m { get; set; }
    }

    public class Current
    {
        public string time { get; set; }
        public int interval { get; set; }
        public decimal temperature_2m { get; set; }
        public decimal wind_speed_10m { get; set; }
    }
}
