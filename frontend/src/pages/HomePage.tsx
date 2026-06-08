import SolicitudForm from "../components/SolicitudForm";
import SolicitudList from "../components/SolicitudList";
import SyncAction from "../components/SyncAction";

export default function HomePage(){
    return (
        <>
            <SolicitudForm />
            <hr/>

            <SyncAction />
            <hr/>

            <SolicitudList />
            <hr/>

        </>
    );
}