import { useEffect, useState } from "react";
import { getSolicitudes } from "../services/SolicitudesService";
import type { Solicitud } from "../types/Solicitud";
import { Link } from "react-router-dom";

export default function SolicitudList() {
    const [solicitudes, setSolicitudes] = useState<Solicitud[]>([]);

    useEffect(() =>{
        loadData();
    }, []);
    
    const loadData = async() => {
        const data = await getSolicitudes();
        console.log(data);
        setSolicitudes(data);
    };

    return (
        <div>
            <h3>Lista de Solicitudes</h3>
            <ul>
                { solicitudes.map((solicitud) => (
                    <li key={solicitud.id}>
                        <Link to={`/info/${solicitud.id}`}></Link>
                        {solicitud.name}
                        {" - "}
                        {solicitud.status}
                    </li>
                ))
                }
            </ul>
        </div>
    );
}