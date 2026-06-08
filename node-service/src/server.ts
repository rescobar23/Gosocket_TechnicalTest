import app from "./app";

const puerto = 4000;

app.listen(puerto, () => {
    console.log(`node-service corriendo en puerto ${puerto}`);
});