import { Request, Response } from "express";
import EnumEspecie from "../enum/EnumEspecie";
import PetRepository from "../repositories/PetRepository";
import PetEntity from "../entities/PetEntity";
import EnumPorte from "../enum/EnumPorte";

let listaDePets: PetEntity[] = [];

let id = 0;
function geraId() {
  id = id + 1;
  return id;
}


export default class PetController{
    constructor(private repository: PetRepository) {}

    async criaPet(req:Request, res:Response) {
        const {nome, especie, dataNasc, adotado, porte} = <PetEntity>req.body;
        if (!Object.values(EnumEspecie).includes(especie)) {
            return res.status(400).json({mensagem: "Espécie inválida"});
        }
        if (porte &&!(porte in EnumPorte)) {
            return res.status(400).json({mensagem: "Porte inválido"});
        }
        const novoPet =  new PetEntity(nome, especie, new Date(dataNasc), adotado, porte);

        await this.repository.criaPet(novoPet);
        return res.status(201).json(novoPet);
    }

    async listaPets(req:Request, res:Response) {
        const pets = await this.repository.listaPets();
        if (!pets) {
            return res.status(404).json({mensagem: "Nenhum pet encontrado"});
        }
        return res.status(200).json(pets);
    }

    async atualizaPets(req:Request, res:Response) {
        const {id} = req.params;
        const  {success, message}  = await this.repository.atualizaPets(Number(id), req.body as PetEntity);
        if (!success) {
            return res.status(404).json({mensagem: message});
        }
        return res.sendStatus(204);
    }

    async deletaPets(req:Request, res:Response) {
        const {id} = req.params;
        const {success, message} = await this.repository.deletaPets(Number(id), req.body as PetEntity);
        if (!success) {
            return res.status(404).json({mensagem: message});
        }
        return res.sendStatus(204);
    }

    async adotaPet(req:Request, res:Response) {
        const {pet_id, adotante_id} = req.params;
        const {success, message} = await this.repository.adotaPet(Number(pet_id), Number(adotante_id));
        if (!success) {
            return res.status(404).json({mensagem: message});
        }
        return res.sendStatus(204);
    }

    async buscaPetPorPorte(req:Request, res:Response) {
        const {porte} = req.query;
        const pets = await this.repository.buscaPetPorPorte(porte as EnumPorte);
        if (!pets) {
            return res.status(404).json({mensagem: "Nenhum pet encontrado para o porte especificado"});
        }
        return res.status(200).json(pets);
    }

    async buscaPetPorCampo(req:Request, res:Response) {
        const {campo, valor} = req.query;   
        const pets = await this.repository.buscaPetPorCampo(campo as keyof PetEntity, valor as string);
        if (!pets) {
            return res.status(404).json({mensagem: "Nenhum pet encontrado para o campo e valor especificados"});
        }
        return res.status(200).json(pets);
    }
}
