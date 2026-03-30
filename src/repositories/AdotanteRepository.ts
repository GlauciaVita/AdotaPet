import { Repository } from "typeorm";
import AdotanteEntity from "../entities/AdotanteEntity";
import InterfaceAdotanteRepository from "./interfaces/InterfaceAdotanteRepository";
import EnderecoEntity from "../entities/Endereco";


export default class AdotanteRepository implements InterfaceAdotanteRepository {
    private repository: Repository<AdotanteEntity>;
    constructor(repository: Repository<AdotanteEntity>) {
        this.repository = repository;
    }
    async criaAdotante(adotante: AdotanteEntity): Promise<void> {
        await this.repository.save(adotante);
    }
    async listaAdotantes(): Promise<AdotanteEntity[]> {
        return this.repository.find();
    }
    async atualizaAdotante(id: number, adotante: AdotanteEntity): Promise<{ success: boolean; message: string }> {
        try {
            const adotanteToUpdate = await this.repository.findOneOrFail({ where: { id } });
            if (!adotanteToUpdate) {
                console.log("Adotante não encontrado!");
                return { success: false, message: "Adotante não encontrado!" };
            }
            Object.assign(adotanteToUpdate, adotante);
            await this.repository.save(adotanteToUpdate);
            return { success: true, message: "Adotante atualizado com sucesso!" };
        } catch (error) {
            console.log("Erro ao atualizar adotante: Adotante não encontrado!");
            return { success: false, message: "Erro ao atualizar adotante: Adotante não encontrado!" };
        }
    }
    async deletaAdotante(id: number): Promise<{ success: boolean; message: string }>{
        try {
            const adotanteToDelete = await this.repository.findOneOrFail({ where: { id } });
            if (!adotanteToDelete) {
                console.log("Adotante não encontrado!");
                return { success: false, message: "Adotante não encontrado!" };
            }
            await this.repository.remove(adotanteToDelete);
            console.log("Adotante deletado com sucesso!");
            return { success: true, message: "Adotante deletado com sucesso!" };
        } catch (error) {
            console.log("Erro ao deletar adotante: Adotante não encontrado!");
            return { success: false, message: "Erro ao deletar adotante: Adotante não encontrado!" };
        }
    }

    async atualizaEnderecoAdotante(id: number, endereco: EnderecoEntity): Promise<{ success: boolean; message: string }> {
        try {
            const adotanteToUpdate = await this.repository.findOne({ where: { id } });
            if (!adotanteToUpdate) {
                console.log("Adotante não encontrado!");
                return { success: false, message: "Adotante não encontrado!" };
            }

            const novoEndereco = new EnderecoEntity(endereco.cidade, endereco.estado);
            adotanteToUpdate.endereco = novoEndereco;
            await this.repository.save(adotanteToUpdate);
            console.log("Endereço do adotante atualizado com sucesso!");
            return { success: true, message: "Endereço do adotante atualizado com sucesso!" };
        } catch (error) {
            console.log("Erro ao atualizar endereço do adotante: Adotante não encontrado!");
            return { success: false, message: "Erro ao atualizar endereço do adotante: Adotante não encontrado!" };
        }
    }
}