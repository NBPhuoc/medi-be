import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { FaqCategory } from './faq-category.entity';

@Entity({
  name: 'faqs',
})
export class Faq {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  question: string;

  @Column()
  answer: string;

  @ManyToOne(() => FaqCategory, (category) => category.id)
  @JoinColumn({
    name: 'category_id',
    foreignKeyConstraintName: 'fk_faq_category',
  })
  category: FaqCategory;

  @Column({ name: 'category_id' })
  categoryId: number;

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
