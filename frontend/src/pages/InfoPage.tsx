import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getSolictud } from "../services/SolicitudesService";
import type { Solicitud } from "../types/Solicitud";

export default function InfoPage(){
    const { id } = useParams();
    const [solicitud, setSolicitud] = useState<Solicitud>();

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const data = await getSolictud(id!);
        setSolicitud(data);
    };

    return (
        <div>
            <h2>{solicitud?.name}</h2>
            <p>Tipo: {solicitud?.type}</p>
            <p>Status: {solicitud?.status}</p>

            <pre>
                {solicitud?.payload}
            </pre>
        </div>
    );
}