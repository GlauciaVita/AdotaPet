import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import EnumEspecie from "../enum/EnumEspecie";
import AdotanteEntity from "./AdotanteEntity";
import EnumPorte from "../enum/EnumPorte";

@Entity()
export default class PetEntity {
    @PrimaryGeneratedColumn()
    id!: number;
    @Column()
    nome: string;
    @Column()
    especie: EnumEspecie;
    @Column({ nullable: true })
    porte?: EnumPorte;
    @Column()
    dataNasc: Date;
    @Column()
    adotado: boolean;
    @ManyToOne(() => AdotanteEntity, (adotante) => adotante.pets, { nullable: true })
    adotante!: AdotanteEntity;

    constructor( nome: string, especie: EnumEspecie, dataNasc: Date, adotado: boolean, porte?: EnumPorte) {
        this.nome = nome;
        this.especie = especie;
        this.dataNasc = dataNasc;
        this.adotado = adotado;
        this.porte = porte;
    }
}

