import { Link, useParams } from 'react-router-dom';
import './CityDatail.css'
import { cities } from '../../data/mockWeatherData';
import { useLocalTime } from '../../hook/useLocalTime';

const CityDatail = () => {
    const { id } = useParams()
    const city = cities.find((city) => city.id === Number(id))
    const localTime = useLocalTime(city?.timezone ?? '')

    if (!city) {
        return (
            <div className='city-datail-container'>
                <h2>Cidade não encontrada</h2>
                <Link to="/">Voltar para a lista de cidades</Link> 
            </div>
        )
    }

    return (<div className='city-datail-container'>
        <div className='city-header'>
            <div className='city-title'>
                <h1>
                    {city.name}
                </h1>
                <p className='country'>{city.country}</p>
            </div>
            <div className='current-time'>
                <span className='time-label'>Horário local</span>
                <span className='time-value'>{localTime}</span>
            </div>
        </div>
    </div>

    )
}

export default CityDatail;