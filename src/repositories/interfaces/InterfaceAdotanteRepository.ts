// InterfaceAdotanteRepository.ts
import AdotanteEntity from "../../entities/AdotanteEntity";
import EnderecoEntity from "../../entities/Endereco";

export default interface InterfaceAdotanteRepository {
    criaAdotante(adotante: AdotanteEntity): Promise<void>;
    listaAdotantes(): Array<AdotanteEntity> | Promise<Array<AdotanteEntity>>;
    atualizaAdotante(id: number, adotante: AdotanteEntity): Promise<{ success: boolean; message?: string }> | void;
    deletaAdotante(id: number, adotante: AdotanteEntity): Promise<{ success: boolean; message?: string }> | void;
    atualizaEnderecoAdotante(id: number, endereco: EnderecoEntity): Promise<{ success: boolean; message?: string }> | void;
}