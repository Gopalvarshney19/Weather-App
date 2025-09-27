import React, { useState } from "react";
import "./App.css";
import Search from "./Components/Search/Search";
import CurrentWeather from "./Components/CurrentWeather/CurrentWeather";
import { Weather_Api_Url, Weather_Api_key } from "./Api";
import Forecast from "./Components/Forecast/Forecast";

const App = () => {
  const [currentweather, setcurrentweather] = useState(null);
  const [forecast, setforecast] = useState(null);

  const handleonsearchchange = (searchdata) => {
    const [lat, lon] = searchdata.value.split(" ");

    const currentweatherfetch = fetch(
      `${Weather_Api_Url}/weather?lat=${lat}&lon=${lon}&appid=${Weather_Api_key}&units=metric`
    );

    const forecastfetch = fetch(
      `${Weather_Api_Url}/forecast?lat=${lat}&lon=${lon}&appid=${Weather_Api_key}&units=metric`
    );

    Promise.all([currentweatherfetch, forecastfetch])
      .then(async (response) => {
        const weatherresponse = await response[0].json();
        const forecastesponse = await response[1].json();

        setcurrentweather({ city: searchdata.label, ...weatherresponse });
        setforecast({ city: searchdata.label, ...forecastesponse });
      })
      .catch((err) => console.log(err));
  };

  console.log(currentweather);
  console.log(forecast);
  return (
    <div className="container">
      <Search onsearchchange={handleonsearchchange} />
      {currentweather && <CurrentWeather data={currentweather} />}
      {forecast  && <Forecast data={forecast}/>}
    </div>
  );
};

export default App;
