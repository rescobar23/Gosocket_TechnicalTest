// Posibles estatus de la solicitud
export type SolicitudStatus = "Pending" | "Processed" | "Failed";

// Representación del objeto Solicitud
export interface Solicitud{
    id: string;
    name: string;
    type: string;
    payload: string;
    status: SolicitudStatus;
    createdAt: string;
}
