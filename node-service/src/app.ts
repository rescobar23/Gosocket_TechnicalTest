import express from "express";
import cors from 'cors';
import solicitudesRouter from "./routes/SolicitudesRoutes";

const app = express();
app.use(express.json());
app.use(cors());
app.use("/api/solicitudes", solicitudesRouter);

export default app;