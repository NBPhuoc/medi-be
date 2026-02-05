import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum MediaType {
  IMAGE = 'image',
  VIDEO = 'video',
  AUDIO = 'audio',
  DOCUMENT = 'document',
}

@Entity({
  name: 'media',
})
export class Media {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    enum: MediaType,
    type: 'enum',
    default: MediaType.IMAGE,
  })
  type: MediaType;

  @Column()
  url: string;

  @Column()
  name: string;

  @Column({ nullable: true })
  altText: string;

  @Column({
    name: 'is_active',
    default: true,
  })
  isActive: boolean;

  @Column({
    name: 'sort_order',
    default: 0,
  })
  sortOrder: number;

  @CreateDateColumn({
    name: 'created_at',
  })
  createdAt: Date;

  @UpdateDateColumn({
    name: 'updated_at',
  })
  updatedAt: Date;
}
