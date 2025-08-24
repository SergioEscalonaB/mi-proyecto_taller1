import { useState, useEffect } from "react";

function Reloj() {
    const [hora, setHora] = useState(new Date().toLocaleTimeString());

    useEffect(() => {
        const intervalo = setInterval(() => {
            setHora(new Date().toLocaleTimeString());
        }, 1000);

        //Limpieza cuando se desmonta el componente
        return () => clearInterval(intervalo);
    }, []);

    return (
        <div>
            <h2>Hora actual: {hora}</h2>
        </div>
    );
}

export default Reloj;