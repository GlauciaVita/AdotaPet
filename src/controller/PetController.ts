import { Request, Response } from "express";
import EnumEspecie from "../enum/EnumEspecie";
import PetRepository from "../repositories/PetRepository";
import PetEntity from "../entities/PetEntity";
import EnumPorte from "../enum/EnumPorte";
import { TipoRequestBodyPets, TipoRequestParamsPets, TipoResponseBodyPets } from "../tipos/tiposPet";

export default class PetController{
    constructor(private repository: PetRepository) {}

    async criaPet(req:Request<TipoRequestBodyPets, {}>, res:Response<TipoResponseBodyPets>) {
        const {nome, especie, dataNasc, adotado, porte} = <PetEntity>req.body;
        if (!Object.values(EnumEspecie).includes(especie)) {
            return res.status(400).json({error: "Espécie inválida"});
        }
        if (porte &&!(porte in EnumPorte)) {
            return res.status(400).json({error: "Porte inválido"});
        }
        const novoPet =  new PetEntity(nome, especie, new Date(dataNasc), adotado, porte);

        await this.repository.criaPet(novoPet);
        return res.status(201).json({ data: { id: novoPet.id, nome: novoPet.nome, especie: novoPet.especie } });
    }

    async listaPets(req:Request<TipoRequestParamsPets, {}, TipoRequestBodyPets>, res:Response<TipoResponseBodyPets>) {
        const pets = await this.repository.listaPets();
        if (!pets) {
            return res.status(404).json({error: "Nenhum pet encontrado"});
        }
        return res.status(200).json({ data: pets });
    }

    async atualizaPets(req:Request<TipoRequestParamsPets, {}, TipoRequestBodyPets>, res:Response<TipoResponseBodyPets>)  {
        const {id} = req.params;
        const  {success, message}  = await this.repository.atualizaPets(Number(id), req.body as PetEntity);
        if (!success) {
            return res.status(404).json({error: message});
        }
        return res.sendStatus(204);
    }

    async deletaPets(req:Request<TipoRequestParamsPets, {}, TipoRequestBodyPets>, res:Response<TipoResponseBodyPets>)  {
        const {id} = req.params;
        const {success, message} = await this.repository.deletaPets(Number(id), req.body as PetEntity);
        if (!success) {
            return res.status(404).json({error: message});
        }
        return res.sendStatus(204);
    }

    async adotaPet(req:Request<TipoRequestParamsPets, {}, TipoRequestBodyPets>, res:Response<TipoResponseBodyPets>) {
        const {pet_id, adotante_id} = req.params;
        const {success, message} = await this.repository.adotaPet(Number(pet_id), Number(adotante_id));
        if (!success) {
            return res.status(404).json({error: message});
        }
        return res.sendStatus(204);
    }

    async buscaPetPorPorte(req:Request<TipoRequestParamsPets, {}, TipoRequestBodyPets>, res:Response<TipoResponseBodyPets>) {
        const {porte} = req.query;
        const pets = await this.repository.buscaPetPorPorte(porte as EnumPorte);
        if (!pets) {
            return res.status(404).json({error: "Nenhum pet encontrado para o porte especificado"});
        }
        return res.status(200).json({data: pets});
    }

    async buscaPetPorCampo(req:Request<TipoRequestParamsPets, {}, TipoRequestBodyPets>, res:Response<TipoResponseBodyPets>) {
        const {campo, valor} = req.query;   
        const pets = await this.repository.buscaPetPorCampo(campo as keyof PetEntity, valor as string);
        if (!pets) {
            return res.status(404).json({error: "Nenhum pet encontrado para o campo e valor especificados"});
        }
        return res.status(200).json({data: pets});
    }
}
