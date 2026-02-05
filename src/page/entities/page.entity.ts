import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'pages' })
export class Page {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    unique: true,
  })
  slug: string;

  @Column()
  title: string;

  @Column({ type: 'text' })
  content: string;

  @Column({
    name: 'is_active',
    default: true,
  })
  isActive: boolean;
}
