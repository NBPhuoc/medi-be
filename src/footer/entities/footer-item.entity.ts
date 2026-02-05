import type { Relation } from 'typeorm';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { FooterSection } from './footer-section.entity';

@Entity({
  name: 'footer_items',
})
export class FooterItem {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => FooterSection, (section) => section.id)
  @JoinColumn({
    name: 'section_id',
    foreignKeyConstraintName: 'fk_footer_item_section',
  })
  section: Relation<FooterSection>;

  @Column({ name: 'section_id' })
  sectionId: number;

  @Column()
  label: string;

  @Column()
  content: string;

  @Column({ nullable: true })
  icon: string;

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
