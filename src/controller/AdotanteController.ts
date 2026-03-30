import AdotanteEntity from "../entities/AdotanteEntity";
import EnderecoEntity from "../entities/Endereco";
import AdotanteRepository from "../repositories/AdotanteRepository";
import { Request, Response } from "express";

export default class AdotanteController {
    constructor(private repository: AdotanteRepository) {}

    async criaAdotante(req: Request, res: Response) {
        const { nome, senha, celular, foto, endereco } = <AdotanteEntity>req.body;
        const novoAdotante = new AdotanteEntity(nome, senha, celular, foto, endereco);
        await this.repository.criaAdotante(novoAdotante);
        return res.status(201).json(novoAdotante);
    }
    async listaAdotantes(req: Request, res: Response) {
        const adotantes = await this.repository.listaAdotantes();
        if (!adotantes) {
            return res.status(404).json({ mensagem: "Nenhum adotante encontrado" });
        }
        return res.status(200).json(adotantes);
    }
    async atualizaAdotante(req: Request, res: Response) {
        const { id } = req.params;
        const { success, message } = await this.repository.atualizaAdotante(Number(id), req.body as AdotanteEntity);
        if (!success) {
            return res.status(404).json({ mensagem: message });
        }
        return res.sendStatus(204);
    }
    async deletaAdotante(req: Request, res: Response) {
        const { id } = req.params;
        await this.repository.deletaAdotante(Number(id));
        return res.sendStatus(204);
    }

    async atualizaEnderecoAdotante(req: Request, res: Response) {
        const { id } = req.params;
        const { success, message } = await this.repository.atualizaEnderecoAdotante(Number(id), req.body as EnderecoEntity);
        if (!success) {
            return res.status(404).json({ mensagem: message });
        }
        return res.sendStatus(204);
    }
}