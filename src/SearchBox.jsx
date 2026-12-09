import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useState } from "react";
import { responsiveFontSizes } from "@mui/material/styles";
import "./SearchBox.css"

export default function SearchBox({updateInfo}) {
    let [city, setCity] = useState("");
    let [Error, setError] = useState(false);
    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "7ddb7d7e096c48a032bbf0b0c362265d";

    let getWeatherInfo = async () => {
        try {
            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
            let jsonResponse = await response.json();
            console.log(jsonResponse);

            let result = {
                city: city,
                temp: jsonResponse.main.temp,
                tempMin: jsonResponse.main.temp_min,
                tempMax: jsonResponse.main.temp_max,
                humidity: jsonResponse.main.humidity,
                feelsLike: jsonResponse.main.feels_like,
                weather: jsonResponse.weather[0].description,
            };
            console.log(result);
            return result;
        }catch(err) {
            throw err;
        }
        
    }

    let handleChange = (evt) => {
        setCity(evt.target.value);
    };

    let handleSubmit = async (evt) => {
        try{
            evt.preventDefault();
            console.log(city);
            setCity("");
            let newInfo = await getWeatherInfo(); //this await untill use search, when search then it get that info
            updateInfo(newInfo); // and pass to the weather update to set the asked whether info
        }
        catch(err) {
            setError(true);
        }
    }
    

    return (
        <div className="searchbox">
            <form onSubmit={handleSubmit}>
                <TextField id="city" label="City Name" variant="outlined" required  sx={{
                input: { color: "white" },
                label: { color: "white" },
                "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                        borderColor: "white",
                    },
                    "&:hover fieldset": {
                        borderColor: "lightblue",
                    },
                },
                }} value={city} onChange={handleChange}/>
                <br></br>
                <br></br>
                <Button variant="contained" type="submit">
                Search
                </Button>
                {Error && <p style={{color: "red"}}>No such place exists!</p>}
            </form>
        </div>
    );
}