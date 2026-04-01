import AdotanteEntity from "../entities/AdotanteEntity";


type TipoRequestBodyAdotante = Omit<AdotanteEntity, 'id' | 'pets' | 'endereco'>;
type TipoRequestParamsAdotante = { id?: number };
type TipoResponseBodyAdotante = {
    data?: 
    | Pick<AdotanteEntity, 'id' | 'nome' | 'celular' | 'endereco'>
    | Pick<AdotanteEntity, 'id' | 'nome' | 'celular' | 'endereco'>[];
    error?: unknown,
};

export { TipoRequestBodyAdotante, TipoRequestParamsAdotante, TipoResponseBodyAdotante };