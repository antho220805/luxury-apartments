import { Link } from 'react-router-dom';
import { useApartments } from '../hooks/useApartments';

function Apartments() {
    const { apartments, loading, error} = useApartments();

    if (loading) return <p>Cargando...</p>;
    if (error)   return <p>{error}</p>;
    
    return (
        <div>
            <h1>Apartamentos</h1>
            <ul>
                {apartments.map((a) => (
                    <li key={a.id}>
                        <Link to={`/apartmentos/${a.id}`}>{a.name}</Link> - {a.location}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Apartments;