//added
import { useState } from "react"

export default function ProductCard(name, price){

    const [add, setAdded] = useState(false);

    return (
        <div className="border p-6 rounded shodow">
            <h3 className="text-xl font-semibold">{name}</h3>
            <p className="text-gray-700">{price}</p>
            <button 
                onClick={() => setAdded(true)}
                className={`mt-4 px-4 py-2 rounded text-whie
                    ${added ? "bg-green-600" : "bg-blue-600"}
                    `}    
            >
                {added ? "agregado" : "Agregar al carrito"}
            </button>
        </div>
    );
}

/*
    - Cada tajeta tiene su propio estado interno
    - added controla si ya se agrego o no
    - el boton cambia:
        - Texto
        - Color
        - Accion

    Esto se le conoce como reactividad en React
*/