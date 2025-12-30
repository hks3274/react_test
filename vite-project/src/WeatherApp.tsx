import React, { useState, useEffect } from 'react';
import './App.css';

interface WeatherData {
    name: string;
    main: {
        temp: number;
        feels_like: number;
        humidity: number;
        pressure: number;
    };
    weather: Array<{
        main: string;
        description: string;
        icon: string;
    }>;
    wind: {
        speed: number;
    };
    sys: {
        country: string;
    };
}

export default function WeatherApp() {
    const [city, setCity] = useState<string>('Seoul'); // 현재 검색할 도시 이름
    const [inputCity, setInputCity] = useState<string>('Seoul'); // 입력창에 입력된 도시 이름
    const [weather, setWeather] = useState<WeatherData | null>(null); // API에서 받아온 날씨 데이터
    const [loading, setLoading] = useState<boolean>(false); // 데이터 로딩 중 상태
    const [error, setError] = useState<string>(''); // 에러 메시지

    const API_KEY = 'a38f339db25e384dd8744af2aa218352'; // OpenWeatherMap API 키

    const fetchWeather = async (cityName: string) => { // 날씨 데이터를 가져오는 비동기 함수
        setLoading(true); // 로딩 상태 시작
        setError(''); // 이전 에러 초기화
        try {
            const response = await fetch( // 날씨 API 호출
                `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric&lang=kr`
            );
            if (!response.ok) { // 응답이 정상적이지 않을 경우
                throw new Error('도시를 찾을 수 없습니다');
            }
            const data = await response.json(); // JSON 데이터 파싱
            setWeather(data); // 날씨 데이터 상태 업데이트
        } catch (err) { // 에러 처리
            setError(err instanceof Error ? err.message : '날씨 정보를 가져올 수 없습니다');
            setWeather(null);
        } finally { // 로딩 상태 종료
            setLoading(false);
        }
    };

    useEffect(() => { // 컴포넌트가 처음 렌더링될 때 기본 도시의 날씨 정보 가져오기
        fetchWeather(city);
    }, []); // 빈 배열을 두 번째 인자로 전달하여 한 번만 실행

    const handleSearch = (e: React.FormEvent) => { // 검색 폼 제출 핸들러
        e.preventDefault(); // 폼 제출 기본 동작 방지
        if (inputCity.trim()) { // 입력된 도시 이름이 비어있지 않을 경우, 공백 제거
            setCity(inputCity); // 현재 도시 상태 업데이트
            fetchWeather(inputCity); // 해당 도시의 날씨 정보 가져오기
        }
    };

    const getWeatherEmoji = (main: string) => { // 날씨 상태에 따른 이모지 반환 함수
        const emojiMap: { [key: string]: string } = { // 날씨 상태와 이모지 매핑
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
        };
        return emojiMap[main] || '🌈';
    };

    return (
        <div className="main-container"> {/* 전체 앱을 감싸는 컨테이너 */}
            <div className="weather-container"> {/* 날씨 정보를 담는 컨테이너 */}
                <h1>🌤️ 날씨 정보</h1>
                
                <form onSubmit={handleSearch} className="search-form"> {/* 검색 폼 */}
                    <input
                        type="text"
                        value={inputCity}
                        onChange={(e) => setInputCity(e.target.value)}
                        placeholder="도시 이름을 입력하세요"
                        className="search-input"
                    />
                    <button type="submit" className="search-button">검색</button>
                </form>

                {loading && <div className="loading">로딩 중...</div>}
                
                {error && <div className="error">{error}</div>}

                {weather && !loading && (
                    <div className="weather-info">  {/* 날씨 정보 컨테이너 */}
                        <div className="location">
                            <h2>{weather.name}, {weather.sys.country}</h2>
                        </div>

                        <div className="weather-main"> {/* 주요 날씨 정보 컨테이너 */}
                            <div className="weather-icon">
                                {getWeatherEmoji(weather.weather[0].main)}  
                            </div>
                            <div className="temperature">
                                {Math.round(weather.main.temp)}°C
                            </div>
                            <div className="weather-description">
                                {weather.weather[0].description}
                            </div>
                        </div>

                        <div className="weather-details"> {/* 추가 날씨 정보 컨테이너 */}
                            <div className="detail-item">
                                <span className="detail-label">체감 온도</span>
                                <span className="detail-value">{Math.round(weather.main.feels_like)}°C</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">습도</span>
                                <span className="detail-value">{weather.main.humidity}%</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">기압</span>
                                <span className="detail-value">{weather.main.pressure} hPa</span>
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