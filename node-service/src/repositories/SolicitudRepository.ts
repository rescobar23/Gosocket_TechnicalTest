import fs from 'fs';
import { Solicitud, SolicitudStatus } from '../models/Solicitud';

const FILE_PATH = "./src/data/solicitudesdb.json";

export class SolicitudRepository {

    private readData(): Solicitud[]{
        const content = fs.readFileSync(FILE_PATH, "utf-8");
        return JSON.parse(content);
    }

    private writeData(data: Solicitud[]){
        fs.writeFileSync(FILE_PATH, JSON.stringify(data, null, 2));
    }

    retrieveAll(){
        return this.readData();
    }

    retrieveById(id: string){
        return this.readData().find(a => a.id === id);
    }

    save(item: Solicitud){
        const data = this.readData();
        data.push(item);
        this.writeData(data);
    }

    updateStatus(id: string, status: SolicitudStatus){
        const data = this.readData();

        const item = data.find(a => a.id === id);
        if(!item)
        {
            return;
        }
        item.status = status;
        this.writeData(data);
    }
}