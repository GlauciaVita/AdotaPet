import PetEntity from "../../entities/PetEntity";
import EnumPorte from "../../enum/EnumPorte";

export default interface InterfacePetRepository {
    criaPet(pet: PetEntity): Promise<void>;
    listaPets(): Array<PetEntity> | Promise<Array<PetEntity>>;
    atualizaPets(id: number, pet: PetEntity): Promise<{ success: boolean; message: string }>;
    deletaPets(id: number, pet: PetEntity): Promise<{ success: boolean; message: string }>;
    adotaPet(pet_id: number, adotante_id: number): Promise<{ success: boolean; message: string }>;
    buscaPetPorPorte(porte: EnumPorte): Promise<PetEntity[]> | PetEntity[];
    buscaPetPorCampo<Tipo extends keyof PetEntity>(campo: Tipo, valor: PetEntity[Tipo]): Promise<PetEntity[]> | PetEntity[];
}

