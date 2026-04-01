import PetEntity from "../entities/PetEntity";

type TipoRequestBodyPets = Omit<PetEntity, 'id'>;
type TipoRequestParamsPets = { id?: number, pet_id?: number, adotante_id?: number };
type TipoResponseBodyPets = {
    data?:
    | Pick<PetEntity, 'id' | 'nome' | 'especie' | 'porte'>
    | Pick<PetEntity, 'id' | 'nome' | 'especie' | 'porte'>[];
    error?: string,
};

export { TipoRequestBodyPets, TipoRequestParamsPets, TipoResponseBodyPets };