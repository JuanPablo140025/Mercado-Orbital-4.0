import { useContext } from "react";
import { Outlet } from "react-router";
import { TemaContext } from "../context/TemaContext.jsx";
import Encabezado from "./Encabezado.jsx";

function LayoutTienda({ totalUnidades, onAbrirCarrito }) {
    const { tema } = useContext(TemaContext);

    return (
        <div className="app" data-tema={tema}>
            <Encabezado totalUnidades={totalUnidades} onAbrirCarrito={onAbrirCarrito} />
            <Outlet />
        </div>
    );
}

export default LayoutTienda;

