import { Link } from "react-router";

function TarjetaPlaneta({ planeta }) {
    return (
        <article className="tarjeta tarjeta-planeta">
            {planeta.imagen && (
                <img
                    src={planeta.imagen}
                    alt={`Vista de ${planeta.nombre}`}
                    className="imagen-planeta"
                />
            )}
            <h3>{planeta.nombre}</h3>
            <p><strong>Clima:</strong> {planeta.clima}</p>
            <p><strong>Distancia:</strong> {planeta.distancia}</p>
            <p>{planeta.descripcion}</p>
            <Link to={`/planetas/${planeta.id}`} className="boton-constructor">
                Ver detalle
            </Link>
        </article>
    );
}

export default TarjetaPlaneta;

