import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'aos/dist/aos.css';
import AOS from 'aos';
import LoadingBar from 'react-top-loading-bar';
import { WiCloud } from "react-icons/wi";

function Weather() {
    const [city, setCity] = useState("");
    const [data, setData] = useState(null);
    const [progress, setProgress] = useState(0);

    const apikey = "91fb7b0fce7d8d511ddc5f831700fcde";

    const handleChange = (e) => {
        setCity(e.target.value);
    };

    useEffect(() => {
        AOS.init({ duration: 1000 });
    }, []);

    const getWeather = () => {
        if (!city.trim()) {
            alert("Please enter a city");
            return;
        }

        setProgress(30);

        axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apikey}`)
            .then(res => {
                setProgress(70);
                setData(res.data);
                setProgress(100);
            })
            .catch(err => {
                alert("City not found");
                setData(null);
                setProgress(100);
            });
    };

    return (
        <div className="container">
            <div style={{ borderRadius: '8px', overflow: 'hidden' }}>
                <LoadingBar
                    color='rgb(249, 10, 10)'
                    height={4}
                    progress={progress}
                    onLoaderFinished={() => setProgress(0)}
                    style={{ borderRadius: '10px' }}
                />
            </div>

            <h1 className="title"><WiCloud /> Weather Forecasting</h1>

            <div className="WeatherContainer">
                <input
                    type="text"
                    name="city"
                    placeholder="Enter city..."
                    value={city}
                    onChange={handleChange}
                />
                <button onClick={getWeather}>Get Weather <WiCloud /></button>

                {data && (
                    <div className="data" data-aos="fade-up" key={data.name}>
                        <p className="cityName"><b>City: </b>{data.name}</p>
                        <h2>Weather Data:</h2>
                        <p><b>Description: </b>{data.weather[0].description}</p>
                        <p><b>Temperature: </b>{data.main.temp} °C</p>
                        <p><b>Wind Speed: </b>{data.wind.speed} m/s</p>
                        <p><b>Humidity: </b>{data.main.humidity}%</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Weather;