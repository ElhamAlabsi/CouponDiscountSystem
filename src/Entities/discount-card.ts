import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";
import { discountType } from "src/Enums/discount-type";

@Entity()
export class DiscountCards {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true })
    code: string;

    @Column({ enum: discountType })
    discountType: discountType;

    @Column('decimal', { precision: 10, scale: 2 })
    discountValue: number;

    @Column()
    expirationMinutes: number;

    @CreateDateColumn()
    createdAt: Date;
}