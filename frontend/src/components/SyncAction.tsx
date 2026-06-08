import { sincronizarSolicitudes } from "../services/SolicitudesService";

export default function SyncAction(){
    const sinc = async() => {
        await sincronizarSolicitudes();

        alert("Sincronización Backend completa");
    };

    return (
        <button onClick={sinc}>
            Sincronizar Backend
        </button>
    );
}