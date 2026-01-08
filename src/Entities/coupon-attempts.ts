import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from "typeorm";
import { Users } from "./user";
import { Products } from "./product";
import { DiscountCards } from "./discount-card";

@Entity()
export class CouponAttempts {

    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Users, (user) => user.couponAttempts)
    user: Users;

    @ManyToOne(() => Products)
    product: Products;

    @ManyToOne(() => DiscountCards)
    discountCard: DiscountCards;

    @Column({ nullable: true })
    failedReason: string;

    @CreateDateColumn()
    timestamp: Date;
}