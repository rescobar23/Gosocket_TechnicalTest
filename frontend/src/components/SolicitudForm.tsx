import { useState } from "react";
import { createSolicitud } from "../services/SolicitudesService";

export default function SolicitudForm(){
    const [name, setName] = useState("");
    const [type, setType] = useState("");
    const [payload, setPayload] = useState("");

    // Event
    const handleSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault();
        
        await createSolicitud({
            name: name,
            type: type,
            payload: payload
        });

        setName("");
        setType("");
        setPayload("");

        alert("Solicitud creada correctamente");
    };

    // Template
    return (
        <form onSubmit={handleSubmit}>
            <h3>Alta Solicitud</h3>

            <input
                placeholder="Nombre"
                value={name}
                onChange={(e) => setName(e.target.value)} />

             <input 
                placeholder="Tipo"
                value={type}
                onChange={(e) => setType(e.target.value)} />

            <textarea
                placeholder="Payload"
                value={payload}
                onChange={(e) => setPayload(e.target.value) } />

            <button type="submit">
                Guardar
            </button>

        </form>
    );
}