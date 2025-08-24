function Boton(){
    const manejarClick = () => {
        alert("!Hiciste click en el botón!");
    };
    return <button onClick={manejarClick}>Haz Click</button>;
}
export default Boton;

