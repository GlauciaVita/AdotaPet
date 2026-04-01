import AdotanteController from "../controller/AdotanteController";
import AdotanteRepository from "../repositories/AdotanteRepository";
import { AppDataSource } from "../config/DataSource";
import AdotanteEntity from "../entities/AdotanteEntity";
import express, { Request, RequestHandler } from "express";
import { TipoRequestParamsAdotante } from "../tipos/tiposAdotante";
import middlewareValidadorBodyAdotante from "../middleware/validadores/adotanteRequestBody";
import middlewareValidadorBodyEndereco from "../middleware/validadores/enderecoRequestBody";

const router = express.Router();
const adotanteRepository = new AdotanteRepository(AppDataSource.getRepository(AdotanteEntity));
const adotanteController = new AdotanteController(adotanteRepository);
const validateBodyAdotante: RequestHandler = (req, res, next) => middlewareValidadorBodyAdotante(req, res, next);
const validateBodyEndereco: RequestHandler = (req, res, next) => middlewareValidadorBodyEndereco(req, res, next);

router.post("/", validateBodyAdotante, (req, res) => adotanteController.criaAdotante(req, res));
router.get("/", (req, res) => adotanteController.listaAdotantes(req, res));
router.put("/:id", (req: Request<TipoRequestParamsAdotante>, res) => adotanteController.atualizaAdotante(req, res));
router.delete("/:id", (req: Request<TipoRequestParamsAdotante>, res) => adotanteController.deletaAdotante(req, res));
router.patch("/:id", validateBodyEndereco, (req: Request<TipoRequestParamsAdotante>, res) => adotanteController.atualizaEnderecoAdotante(req, res));

export default router;


