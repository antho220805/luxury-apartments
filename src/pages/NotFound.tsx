import {Link} from 'react-router-dom';

function NotFound(){
    return(
        <div>
            <h1>Pagina no encontrada</h1>
            <p>La direccion que buscas no existe.</p>
            <Link to="/">Volver al Inicio</Link>
        </div>
    );
}

export default NotFound;