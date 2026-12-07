import { createContext, useState } from "react";

export const TemaContext = createContext(null);

export function TemaProvider({ children }) {
    const [tema, setTema] = useState("cian");

    function cambiarTema(nuevo) {
        setTema(nuevo);
    }

    return (
        <TemaContext.Provider value={{ tema, cambiarTema }}>
            {children}
        </TemaContext.Provider>
    );
}
