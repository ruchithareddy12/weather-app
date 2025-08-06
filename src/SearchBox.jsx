import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from "react";
import "./SearchBox.css";

export default function SearchBox({ updateInfo }) {
    let [city, setCity] = useState("");
    let [error, setError] = useState(false);
    let API_URL = "https://api.openweathermap.org/data/2.5/weather";
    let API_KEY = "cf8a04dd1c521202bb629254a4d39d30";

    let getWeatherData = async () => {
        try {
            let res = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
            let jsonRes = await res.json();
            let result = {
                city: city,
                temp: jsonRes.main.temp,
                humidity: jsonRes.main.humidity,
                tempMax: jsonRes.main.temp_max,
                tempMin: jsonRes.main.temp_min,
                weather: jsonRes.weather[0].description,
                feelsLike: jsonRes.main.feels_like,
            };
            console.log(result);
            return result;
        } catch (error) {
            throw error;
        }
    };

    let handleChange = (event) => {
        setCity(event.target.value);
    };

    let handleSubmit = async (event) => {
        try {
            event.preventDefault();
            setCity("");
            let recentInfo = await getWeatherData();
            updateInfo(recentInfo);
        } catch (error) {
            setError(true);
        }
    };

    return (
        <div>
            <form className="SearchBox" onSubmit={handleSubmit}>
                <TextField
                    id="city"
                    label="City Name"
                    variant="outlined"
                    value={city}
                    onChange={handleChange}
                />
                <br /><br />
                <Button variant="contained" type="submit">Search</Button>
                {error && <p >No such place exists!</p>}
            </form>
        </div>
    );
}
