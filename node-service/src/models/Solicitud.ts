export type SolicitudStatus = "Pending" | "Processed" | "Failed";

export interface Solicitud {
    id: string;
    name: string;
    type: string;
    payload: string;
    status: SolicitudStatus;
    createdAt: string;
}