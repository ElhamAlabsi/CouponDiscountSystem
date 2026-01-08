import { Controller } from '@nestjs/common';
import { Get, Post, Delete, Patch, Body, Param, Query } from '@nestjs/common';
import { UserDto } from 'src/DTOs/user.dto';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
    constructor(private service: UserService) { }

    @Post()
    createUser(@Body() body: UserDto) {
        return this.service.createUser(body);  
    }

    @Get()
    getAllUsers() {
        return this.service.getAllUsers();
    }

    @Get('/:id')
    getUser(@Param('id') id: string) {
        return this.service.getUserById(parseInt(id));
    }

    @Patch('/:id')
    updateUserInfo(@Param('id') id: string , @Body() body : UserDto) {
        return this.service.updateInfo(parseInt(id) , body);
    }

    @Delete('/:id')
    deleteUser(@Param('id') id: string) {
        return this.service.deleteUserById(parseInt(id));
    }

}
