import { useEffect, useState } from "react";
import './weather.css';


interface WeatherData {
  name : string;
  main: {
    temp: number;
    feels_like : number;
    humidity : number;
    pressure : number;
  };
  weather: Array<{
    main : string;
    description : string;
    icon : string;
  }>;
  wind : {
    speed : number;
  };
  sys : {
    country : string;
  }
}


export  default function weatherTest() {
  const [city, setCity] = useState<string>('Seoul');
  const [inputCity, setInputCity] = useState<string>('Seoul');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const API_KEY = 'a38f339db25e384dd8744af2aa218352';

  const fetchWeather = async (cityName : string) => {
    setLoading(true);
    setError('');
    try {
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric&lang=kr`
        );
        if(!response.ok) {
          throw new Error('도시를 찾을 수 없습니다.');
        }
        const data = await response.json();
        setWeather(data);
      } catch (err) {
        setError(err instanceof Error ?  err.message :  '날씨 정보를 가져올 수 없습니다.');
        setWeather(null);
      } finally {
        setLoading(false);
      }
    };

    useEffect(()=>{
      fetchWeather(city);
    },[]);

    const handleSearch = (e: React.FormEvent) => {
      e.preventDefault();
      if(inputCity.trim()) {
        setCity(inputCity);
        fetchWeather(inputCity);
      }
    };

    const getWeatherEmoji = (main : string) => {
      const emojiMap: {[key : string]: string} = {
        Clear: '☀️',
            Clouds: '☁️',
            Rain: '🌧️',
            Drizzle: '🌦️',
            Thunderstorm: '⛈️',
            Snow: '❄️',
            Mist: '🌫️',
            Smoke: '💨',
            Haze: '🌫️',
            Dust: '💨',
            Fog: '🌫️',
      }
      return emojiMap[main] || '🌈';
    }; 
  
  return (
    <div className = 'main-container'>
      <div className="weather-container">
        <h1>🌤️ 날씨 정보</h1> 
        <form onSubmit={handleSearch} className='search-form'>
          <input
            type="text"
            value={inputCity}
            onChange={(e) => setInputCity(e.target.value)}
            placeholder="도시 이름을 입력하세요"
            className="search-input"
            />
            <button type = "submit" className="search-button">검색</button>
        </form>

        {loading && <div className="loading">로딩중</div>}

        {error && <div className="error">{error}</div>}

        {weather && !loading && (
          <div className = "weather-info">
            <div className="location">
              <h2>{weather.name}, {weather.sys.country}</h2>
            </div>
            <div className="weather-main">
              <div className="weather-icon">
                {getWeatherEmoji(weather.weather[0].main)}
              </div>
              <div className="temperature">
                {Math.round(weather.main.temp)}˚C
              </div>
              <div className="weather-description">
                {weather.weather[0].description}
              </div>
            </div>

            <div className="weather-details">
              <div className="detail-item">
                <span className="detail-label">체감 온도</span>
                <span className="detail-value">{Math.round(weather.main.feels_like)}˚C</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">습도</span>
                <span className="detail-value">{weather.main.humidity}%</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">기압</span>
                <span className="detail-value">{weather.main.pressure}hPa</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">풍속</span>
                <span className="detail-value">{weather.wind.speed} m/s</span>
              </div>

            </div>
          
          </div>
        )}

      </div>
    </div>
  );
}