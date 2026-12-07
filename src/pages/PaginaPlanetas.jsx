import { PLANETAS } from "../data/planetas.js";
import TarjetaPlaneta from "../components/TarjetaPlaneta.jsx";

function PaginaPlanetas() {
    return (
        <section className="seccion-planetas">
            <h2 className="titulo-pagina">Planetas del sector</h2>
            <p className="constructor-intro">
                Destinos cercanos a la estación para explorar y probar tu nave.
            </p>
            <div className="lista-piezas">
                {PLANETAS.map((planeta) => (
                    <TarjetaPlaneta key={planeta.id} planeta={planeta} />
                ))}
            </div>
        </section>
    );
}

export default PaginaPlanetas;
