import { SolicitudRepository } from "../repositories/SolicitudRepository";
import { Processor } from "../helpers/Processor";

const backedUrl = process.env.BACKEND_URL ?? "http://localhost:5221/api/solicitudes";

export class SyncService {
    private repositorio = new SolicitudRepository();
    private procesador = new Processor();

    async Sincronizar(){

        // Obtener todas las solicitudes almacenadas
        const solicitudes = this.repositorio.retrieveAll();

        // filtrar la que estan en estado Pendiente
        const solicitudesPendientes = solicitudes.filter(a => a.status === "Pending")
        for (const element of solicitudesPendientes) {
            try{
                // Como se procesaran?
                const procesarBy = this.procesador.get(element.type);
                // Tratamiento al payload
                element.payload = procesarBy.process(element.payload);
                element.status = "Processed";

                // TODO:
                // Enviar al Backend (.Net)
                await fetch(backedUrl, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(element)
                });

                // Actualizar el estatus de la solictud
                this.repositorio.updateStatus(element.id, "Processed");
            }
            catch(error){
                // Fallo, actualizar estatus de la solicitud
                this.repositorio.updateStatus(element.id, "Failed");
            }
        }
    }
}