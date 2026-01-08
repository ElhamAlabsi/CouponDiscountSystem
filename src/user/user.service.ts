import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { privateDecrypt } from 'crypto';
import { Users } from 'src/Entities';
import { Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';

@Injectable()
export class UserService {
    constructor(@InjectRepository(Users) private repo: Repository<Users>) { }

    createUser(createUser) {
        const user = this.repo.create(createUser);
        return (this.repo.save(user));
    }

    async getAllUsers() {
        return await this.repo.find();
    }

    getUserById(id: number) {
        return this.repo.findOne({ where: { id } });
    }

    async deleteUserById(id: number) {
        const user = await this.repo.findOne({ where: { id } });
        if (!user) {
            throw new NotFoundException('user not found !')
        }

        return this.repo.delete(user);
    }


    async updateInfo(id: number, req: Partial<Users>) {
        const user = await this.repo.findOne({ where: { id } });
        if (!user) {
            throw new NotFoundException('user not found !')
        }
        Object.assign(user, req);
        return this.repo.save(user);
    }






}
