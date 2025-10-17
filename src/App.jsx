import React, { useState } from 'react';
import { FaSearch } from "react-icons/fa";
import { WiHumidity } from "react-icons/wi";
import { WiStrongWind } from "react-icons/wi";
import axios from 'axios';

function App() {
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [temperature, setTemperature] = useState(null);
  const [humidity, setHumidity] = useState(null);
  const [windSpeed, setWindSpeed] = useState(null);
  const [cityName, setCityName] = useState("");
  const [weatherIcon, setWeatherIcon] = useState("01d");
  const [isFocused, setIsFocused] = useState(false);

  const API_KEY = "1815a2cc179e96cc1c8c5da19525807a";

  const fetchWeather = async () => {
    if (!search) return;
    setLoading(true);
    try {
      const { data } = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${search}&units=metric&appid=${API_KEY}`);
      if (data.cod === 200) {
        setTemperature(data.main.temp);
        setHumidity(data.main.humidity);
        setWindSpeed(data.wind.speed);
        setCityName(data.name);
        setWeatherIcon(data.weather[0].icon);
      }
    } catch (error) {
      console.log(error);
      setCityName("City not found");
      setTemperature(null);
      setHumidity(null);
      setWindSpeed(null);
      setWeatherIcon("01d");
    }
    setLoading(false);
  };

  return (
    <div className='flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 to-black text-white p-4'>
      {/* Main Card with Border Gradient */}
      <div className='relative w-full max-w-md p-8 rounded-3xl bg-white/10 backdrop-blur-lg border border-transparent'>
        {/* Border Gradient for Card */}
        <div className='absolute inset-0 rounded-3xl p-[2px]'>
          <div className='w-full h-full rounded-3xl bg-gradient-to-r from-blue-400 via-purple-500 to-pink-400 opacity-30'></div>
        </div>
        
        <div className='relative z-10'>
          {/* Search Bar with Border Gradient on Focus */}
          <div className={`relative mb-6 ${isFocused ? 'bg-gradient-to-r from-blue-400 to-purple-500 p-[2px] rounded-full' : ''}`}>
            <div className={`flex items-center rounded-full px-4 py-2 w-full backdrop-blur-sm ${isFocused ? 'bg-white/20' : 'bg-white/20'}`}>
              <input
                type="text"
                placeholder="Search city..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && fetchWeather()}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                className='flex-1 text-white placeholder-white/70 outline-none bg-transparent px-2'
              />
              <FaSearch 
                onClick={fetchWeather} 
                className='text-white cursor-pointer hover:text-white/80 transition-colors' 
              />
            </div>
          </div>

          {/* Weather Content */}
          {!loading ? (
            <div className='flex flex-col items-center'>
              <img 
                src={`https://openweathermap.org/img/wn/${weatherIcon}@2x.png`} 
                alt="Weather icon" 
                className='w-24 h-24 mb-4' 
              />
              <h1 className='text-5xl font-bold mb-1'>
                {temperature !== null ? `${Math.round(temperature)}°C` : "--"}
              </h1>
              <h2 className='text-2xl mt-2 font-semibold text-center'>
                {cityName || "Search for a city"}
              </h2>

              <div className='w-full mt-8 flex justify-between px-4'>
                <div className='flex flex-col items-center'>
                  <WiHumidity className='text-4xl' />
                  <span className='text-xl font-medium'>
                    {humidity !== null ? `${humidity}%` : "--"}
                  </span>
                  <p className='text-sm opacity-80'>Humidity</p>
                </div>
                <div className='flex flex-col items-center'>
                  <WiStrongWind className='text-4xl' />
                  <span className='text-xl font-medium'>
                    {windSpeed !== null ? `${windSpeed} km/h` : "--"}
                  </span>
                  <p className='text-sm opacity-80'>Wind Speed</p>
                </div>
              </div>
            </div>
          ) : (
            <div className='flex justify-center items-center h-40'>
              <div className='animate-pulse text-xl'>Loading...</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;