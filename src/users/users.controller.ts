import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiOkResponse,
  ApiOperation,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserResponseDto } from './dto/user-response.dto';
import { UsersService } from './users.service';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @ApiOperation({ summary: 'Cria um novo usu�rio' })
  @ApiOkResponse({ type: UserResponseDto })
  create(@Body() createUserDto: CreateUserDto): Promise<UserResponseDto> {
    return this.usersService.create(createUserDto);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Valida credenciais do usu�rio' })
  @ApiOkResponse({ type: UserResponseDto })
  login(@Body() loginUserDto: LoginUserDto): Promise<UserResponseDto> {
    return this.usersService.validateCredentials(
      loginUserDto.email,
      loginUserDto.senha,
    );
  }

  @Get()
  @ApiOperation({ summary: 'Lista todos os usu�rios' })
  @ApiOkResponse({ type: UserResponseDto, isArray: true })
  findAll(): Promise<UserResponseDto[]> {
    return this.usersService.findAll();
  }

  @Get('search')
  @ApiOperation({ summary: 'Busca usu�rio por email e/ou CPF' })
  @ApiQuery({ name: 'email', required: false })
  @ApiQuery({ name: 'cpf', required: false })
  @ApiOkResponse({ type: UserResponseDto })
  findByEmailOrCpf(
    @Query('email') email?: string,
    @Query('cpf') cpf?: string,
  ): Promise<UserResponseDto> {
    return this.usersService.findByEmailOrCpf({ email, cpf });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obt�m detalhes de um usu�rio' })
  @ApiOkResponse({ type: UserResponseDto })
  findOne(
    @Param('id', new ParseUUIDPipe()) id: string,
  ): Promise<UserResponseDto> {
    return this.usersService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualiza dados de um usu�rio' })
  @ApiOkResponse({ type: UserResponseDto })
  update(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() updateUserDto: UpdateUserDto,
  ): Promise<UserResponseDto> {
    return this.usersService.update(id, updateUserDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Remove um usu�rio' })
  remove(@Param('id', new ParseUUIDPipe()) id: string): Promise<void> {
    return this.usersService.remove(id);
  }
}
