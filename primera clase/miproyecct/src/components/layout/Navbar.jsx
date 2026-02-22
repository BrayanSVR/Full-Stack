export default function Navbar({brand}){
    return(
        <nav>
            <h2>{brand}</h2>
            <ul>
                <li>Inicio</li>
                <li>Productos</li>
                <li>Contactos</li>
            </ul>
        </nav>
    );
}

/*Export default -> Permite usarlo fuera del archivo
NavBar - */