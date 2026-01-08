import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from "typeorm";
import { CouponAttempts } from "./coupon-attempts";

@Entity()
export class Users {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    phoneNumber: number;

    @OneToMany(() => CouponAttempts, (attempt) => attempt.user)
    couponAttempts: CouponAttempts[];
}