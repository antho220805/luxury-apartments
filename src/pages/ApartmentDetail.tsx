import {useParams} from 'react-router-dom';

function ApartmentDetail() {
    const {id} = useParams();

    return <h1>Detalle del apartamento {id}</h1>;
}

export default ApartmentDetail;