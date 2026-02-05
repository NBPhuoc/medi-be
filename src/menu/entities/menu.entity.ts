import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity({ name: 'menus' })
export class Menu {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  locale: string;

  @Column()
  title: string;

  @Column({
    name: 'parent_id',
  })
  parentId: number;

  @ManyToOne(() => Menu, (menu) => menu.id)
  @JoinColumn({
    name: 'parent_id',
    foreignKeyConstraintName: 'fk_menu_parent',
  })
  parent: Menu;

  @OneToMany(() => Menu, (menu) => menu.parent)
  children: Menu[];

  @Column({
    nullable: true,
  })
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
}
