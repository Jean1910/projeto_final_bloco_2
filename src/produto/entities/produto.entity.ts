import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
} from 'typeorm';
import { Categoria } from '../../categoria/entities/categoria.entity';

@Entity()
export class Produto {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  nome!: string;

  @Column()
  preco!: number;

  @Column()
  quantidade!: number;

  @ManyToOne(() => Categoria, categoria => categoria.produtos, {
    onDelete: 'CASCADE',
  })
  categoria!: Categoria;
}

