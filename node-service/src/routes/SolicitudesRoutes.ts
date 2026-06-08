import { Router } from "express";
import crypto from 'crypto';

import { SolicitudRepository } from "../repositories/SolicitudRepository";
import { SyncService } from "../services/SyncService";
import { Solicitud } from "../models/Solicitud";

const solicitudesRouter = Router();
const repositorio = new SolicitudRepository();
const syncService = new SyncService();


solicitudesRouter.get("/", (req, resp) => {
    resp.json(repositorio.retrieveAll());
});

solicitudesRouter.get("/:id", (req, resp) => {
    const id = req.params.id;
    resp.json(repositorio.retrieveById(id));
});

solicitudesRouter.post("/", (req, resp) => {
    console.log(req.body);
    const item: Solicitud = {
        id: crypto.randomUUID(),
        name: req.body.name,
        type: req.body.type,
        payload: req.body.payload,
        status: "Pending",
        createdAt: new Date().toUTCString()
    };

    repositorio.save(item);

    resp.sendStatus(201);
});

solicitudesRouter.post("/sync", async(requ, resp) => {
    
    await syncService.Sincronizar();
    
    resp.sendStatus(200);
});

export default solicitudesRouter;