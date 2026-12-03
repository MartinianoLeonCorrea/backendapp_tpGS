import { Entity, PrimaryKey, Property, ManyToOne } from '@mikro-orm/core';
import { Persona } from '../persona/persona.entity';
import { Dictado } from '../dictado/dictado.entity';

@Entity({ tableName: 'avisos' })
export class Aviso {
  @PrimaryKey()
  id!: number;

  @Property({ length: 150 })
  titulo!: string;

  @Property({ type: 'text' })
  contenido!: string;

  @Property({ fieldName: 'created_at', onCreate: () => new Date() })
  createdAt: Date = new Date();

  @Property({ fieldName: 'updated_at', onCreate: () => new Date(), onUpdate: () => new Date() })
  updatedAt: Date = new Date();

  @ManyToOne(() => Persona)
  autor!: Persona;

  @ManyToOne(() => Dictado, { nullable: true })
  dictado?: Dictado;
}
