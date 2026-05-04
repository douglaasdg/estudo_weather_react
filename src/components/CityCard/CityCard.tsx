
import { useLocalTime } from '../../hook/useLocalTime';
import type { City } from '../../types/city';
import './CityCard.css'

interface CityCardProps {
    city: City
}

const CityCard = ({ city }: CityCardProps) => {
    const { name, country, temperature, weatherDescription, lastUpdated, timezone } = city
    const localTime = useLocalTime(timezone)
    return (
        <div className='city-card'>
            <div className='city-name'>{name}</div>
            <div className='country'>{country}</div>
            <div className='temperature'>{temperature}</div>
            <div className='weather-description'>{weatherDescription}</div>
            <div className='clock'>{localTime}</div>
            <div className='last-updated'>{lastUpdated}</div>
        </div>
    )
}

export default CityCard;