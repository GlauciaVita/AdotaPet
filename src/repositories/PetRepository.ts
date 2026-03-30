import { Repository } from "typeorm";
import PetEntity from "../entities/PetEntity";
import InterfacePetRepository from "../repositories/interfaces/InterfacePetRepository"; 
import AdotanteEntity from "../entities/AdotanteEntity";
import EnumPorte from "../enum/EnumPorte";

export default class PetRepository implements InterfacePetRepository {
    private petRepository: Repository<PetEntity>;
    private AdotanteRepository: Repository<AdotanteEntity>;
    constructor(petRepository: Repository<PetEntity>, AdotanteRepository: Repository<AdotanteEntity>) {
        this.petRepository = petRepository;
        this.AdotanteRepository = AdotanteRepository;
    }
    
    
    async criaPet(pet: PetEntity): Promise<void> {
        console.log("Criando pet:", pet);
        await this.petRepository.save(pet);
    }
    async listaPets(): Promise<PetEntity[]> {
        const pets = await this.petRepository.find();
        console.log(pets);
        return pets;
    }
    async atualizaPets(id: number, newData: PetEntity): Promise<{ success: boolean; message: string }> {
        try {
            const petToUpdate = await this.petRepository.findOne({ where: { id } });

            if (!petToUpdate) {
                console.log("Pet não encontrado!");
                return { success: false, message: "Pet não encontrado!" };
            }

            Object.assign(petToUpdate, newData);
            await this.petRepository.save(petToUpdate);
            return { success: true, message: "Pet atualizado com sucesso!" };
        } catch (error) {
            console.log("Erro ao atualizar pet: Pet não encontrado!");
            return { success: false, message: "Pet não encontrado!" };
        }
    }

    async deletaPets(id: number, pet: PetEntity): Promise<{ success: boolean; message: string }>  {
        try {
            const petToDelete = await this.petRepository.findOne({ where: { id } });
            if (!petToDelete) {
                console.log("Pet não encontrado!");
                return { success: false, message: "Pet não encontrado!" };
            }
            await this.petRepository.remove(petToDelete);
            console.log("Pet deletado com sucesso!");

            return { success: true, message: "Pet deletado com sucesso!" };
        }
        catch (error) {
            console.log("Erro ao deletar pet: Pet não encontrado!");
            return { success: false, message: "Pet não encontrado!" };
        }
    }

    async adotaPet(pet_id: number, adotante_id: number): Promise<{ success: boolean; message: string }> {
        try {
            const petToAdopt = await this.petRepository.findOne({ where: { id: pet_id } });
            if (!petToAdopt) {
                console.log("Pet não encontrado!");
                return { success: false, message: "Pet não encontrado!" };
            }
            const adotante = await this.AdotanteRepository.findOne({ where: { id: adotante_id } });
            if (!adotante) {
                console.log("Adotante não encontrado!");
                return { success: false, message: "Adotante não encontrado!" };
            }

            petToAdopt.adotado = true;
            petToAdopt.adotante = adotante;

            await this.petRepository.save(petToAdopt);
            console.log("Pet adotado com sucesso!");    

            await this.AdotanteRepository.save(adotante);
            console.log("Adotante atualizado com sucesso!");

            return { success: true, message: "Pet adotado com sucesso!" };
        }
        catch (error) {
            console.log("Erro ao adotar pet: ", error);
            return { success: false, message: "erro ao adotar pet: " + error };
        }
    }

    async buscaPetPorPorte(porte: EnumPorte): Promise<PetEntity[]> {
        const pets = await this.petRepository.find({ where: { porte } });
        return pets;
    }

    buscaPetPorCampo<Tipo extends keyof PetEntity>(campo: Tipo, valor: PetEntity[Tipo]): Promise<PetEntity[]> | PetEntity[] {
        const pets = this.petRepository.find({ where: { [campo]: valor } });
        return pets;
    }

}