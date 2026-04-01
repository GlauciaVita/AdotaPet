import express, { Request, Response } from "express";
import PetController from "../controller/PetController";
import PetRepository from "../repositories/PetRepository";
import { AppDataSource } from "../config/DataSource";
import PetEntity from "../entities/PetEntity";
import AdotanteEntity from "../entities/AdotanteEntity";
import { TipoRequestBodyPets, TipoRequestParamsPets, TipoResponseBodyPets } from "../tipos/tiposPet";

const router = express.Router();

const petRepository = new PetRepository(
    AppDataSource.getRepository(PetEntity),
    AppDataSource.getRepository(AdotanteEntity)
);
const petController = new PetController(petRepository);

router.post("/", (req: Request<TipoRequestBodyPets>, res: Response<TipoResponseBodyPets>) => petController.criaPet(req, res));
router.get("/", (req: Request<TipoRequestParamsPets, {}, TipoRequestBodyPets>, res: Response<TipoResponseBodyPets>) => petController.listaPets(req, res));
router.put("/:id", (req: Request<TipoRequestParamsPets, {}, TipoRequestBodyPets>, res: Response<TipoResponseBodyPets>) => petController.atualizaPets(req, res));
router.delete("/:id", (req: Request<TipoRequestParamsPets, {}, TipoRequestBodyPets>, res: Response<TipoResponseBodyPets>) => petController.deletaPets(req, res));
router.put("/:pet_id/:adotante_id", (req: Request<TipoRequestParamsPets, {}, TipoRequestBodyPets>, res: Response<TipoResponseBodyPets>) => petController.adotaPet(req, res));
router.get("/filtroPorte", (req: Request<TipoRequestParamsPets, {}, TipoRequestBodyPets>, res: Response<TipoResponseBodyPets>) => petController.buscaPetPorPorte(req, res));
router.get("/filtro", (req: Request<TipoRequestParamsPets, {}, TipoRequestBodyPets>, res: Response<TipoResponseBodyPets>) => petController.buscaPetPorCampo(req, res));

export default router;