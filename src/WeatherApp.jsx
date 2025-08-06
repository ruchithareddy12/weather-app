import { useState } from "react";
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";

export default function WeatherApp() {
    let [weatherInfo, setWeatherInfo] = useState({
        city: "Delhi",
        temp: 25,
        feelsLike: 27,
        humidity: 25,
        tempMax: 25,
        tempMin: 25,
        weather: "haze",
    });

    let updateInfo = (res) => {
        setWeatherInfo(res);
    };

    return (
        <div>
            <h2>Weather App</h2>
            <SearchBox updateInfo={updateInfo} />
            <InfoBox info={weatherInfo} />
        </div>
    );
}
