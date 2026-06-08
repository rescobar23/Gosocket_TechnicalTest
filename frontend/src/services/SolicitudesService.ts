import type { Solicitud } from "../types/Solicitud";

const API_URL = import.meta.env.BE_API_URL ?? "http://localhost:4000/api";

export async function getSolictud(id: string): Promise<Solicitud>{
    let response = await fetch(`${API_URL}/solicitudes/${id}`)
    if(response.ok)
    {
        return response.json();
    }
    throw new Error(`Error obteniendo solicitud ${id}: ${response.statusText}`);
}

export async function getSolicitudes(): Promise<Solicitud[]> {
    let response = await fetch(`${API_URL}/solicitudes`);
    if(response.ok)
    {
        return response.json();
    }
    throw new Error(`Error obteniendo solicitudes: ${response.statusText}`);
}

export async function createSolicitud(data: {
    name: string,
    type: string,
    payload: string
}): Promise<void>{
    let response = await fetch(`${API_URL}/solicitudes`,{
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    if(!response.ok)
    {
        throw new Error(`Error al crear la solicitud: ${response.statusText}`);        
    }
}

export async function sincronizarSolicitudes(): Promise<void>{
    let response = await fetch(`${API_URL}/solicitudes/sync`, {
        method: "POST"
    });

    if(!response.ok)
    {
        throw new Error(`Error al sincronizar las solicitudes: ${response.statusText}`);
    }
}