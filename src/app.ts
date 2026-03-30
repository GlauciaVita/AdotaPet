import express, { Response } from "express";
import router from "./routes";
import "reflect-metadata";
import { AppDataSource } from "./config/DataSource";

AppDataSource.initialize()
    .then(() => {
        console.log("Data Source inicializado!");
    })
    .catch((err) => {
        console.error("Erro na inicialização do Data Source:", err);
    });


const app = express();
app.use(express.json());
router(app);




export default app;
