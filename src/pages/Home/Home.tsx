import { Link } from 'react-router-dom';
import CityCard from '../../components/CityCard/CityCard';
import { cities } from '../../data/mockWeatherData';
import './Home.css'

const Home = () => {
    return (
        <div className='home-container'>
            <h1>Previsão do tempo</h1>
            <div className='cities-grid'>
                {cities.map((city) => {
                    return (
                        <Link to={`/city/${city.id}`} key={city.id}>
                            <CityCard city={city} key={city.id}/>
                        </Link>
                    )
                })}
            </div>
        </div>
    )
}

export default Home;