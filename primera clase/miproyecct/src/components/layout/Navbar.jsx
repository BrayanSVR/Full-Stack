export default function Navbar({brand}){
    return(
        <nav>
            <h2>{brand}</h2>
            <ul>
                <li>Inicio</li>
                <li>Productos</li>
                <li className="bg-blue-600 px-3 py-1 rounded">Contactos</li>
            </ul>
        </nav>
    );
}

/*Export default -> Permite usarlo fuera del archivo
NavBar - */