import './Weather.css';
import axios from "axios";
import { useEffect, useState } from "react";

const Weather = () => {
    const [weatherData, setWeatherData] = useState<DanePogodoweMiasta[]>([])

    interface DanePogodoweMiasta {
        cisnienie: number,
        data_pomiaru: number,
        godzina_pomiaru: number,
        id_stacji: number,
        kierunek_wiatru: number,
        predkosc_wiatru: number,
        stacja: string,
        suma_opadu: number,
        temperatura: number,
        wilgotnosc_wzgledna: number,
    }

    const getWeatherData = () => {
        axios.get('https://danepubliczne.imgw.pl/api/data/synop')
            .then(res => {
                setWeatherData(res.data);
            })
    }

    useEffect(() => {
        getWeatherData();
    }, [])

    console.log(weatherData);

    return (
        <div>
            <div className='weatherList'>
                {weatherData.map((weatherItem) => {
                    return (
                        <div className='weatherItem' key={weatherItem.id_stacji}>
                            <h2>{weatherItem.stacja}</h2>
                            <p>Temperatura: {weatherItem.temperatura} st. C.</p>
                            <p>Ciśnienie: {weatherItem.cisnienie} hPa</p>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
export default Weather;