import Saludo from "./Saludo";
import Contador from "./Contador";
import Boton from "./Boton";
import Reloj from "./Reloj";


function App() {
    return (
        <div>
            <Saludo nombre="Sergio" edad={30} />
            <Saludo nombre="Fernando" edad={25} />
            <Contador />
            <Boton />
            <Reloj />

        </div>
    );
}

export default App;
