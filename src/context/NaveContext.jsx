import { createContext, useState } from "react";

export const NaveContext = createContext(null);

const NAVE_VACIA = { chasis: null, casco: null, motor: null, alas: null, arma: null };

export function NaveProvider({ children }) {
    const [nave, setNave] = useState(NAVE_VACIA);

    function elegirPieza(pieza) {
        if (!pieza?.categoria) return;
        setNave((actual) => ({ ...actual, [pieza.categoria]: pieza }));
    }

    function reiniciarNave() {
        setNave(NAVE_VACIA);
    }

    return (
        <NaveContext.Provider value={{ nave, elegirPieza, reiniciarNave }}>
            {children}
        </NaveContext.Provider>
    );
}
