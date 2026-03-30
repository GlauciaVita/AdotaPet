import express from "express";
import PetController from "../controller/PetController";
import PetRepository from "../repositories/PetRepository";
import { AppDataSource } from "../config/DataSource";
import PetEntity from "../entities/PetEntity";
import AdotanteEntity from "../entities/AdotanteEntity";

const router = express.Router();

const petRepository = new PetRepository(
    AppDataSource.getRepository(PetEntity),
    AppDataSource.getRepository(AdotanteEntity)
);
const petController = new PetController(petRepository);

router.post("/", (req, res) => petController.criaPet(req, res));
router.get("/", (req, res) => petController.listaPets(req, res));
router.put("/:id", (req, res) => petController.atualizaPets(req, res));
router.delete("/:id", (req, res) => petController.deletaPets(req, res));
router.put("/:pet_id/:adotante_id", (req, res) => petController.adotaPet(req, res));
router.get("/filtroPorte", (req, res) => petController.buscaPetPorPorte(req, res));
router.get("/filtro", (req, res) => petController.buscaPetPorCampo(req, res));

export default router;