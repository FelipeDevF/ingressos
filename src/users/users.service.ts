import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { UserResponseDto } from './dto/user-response.dto';
import { PasswordService } from '../common/services/password.service';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    private readonly passwordService: PasswordService,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<UserResponseDto> {
    const hashedPassword = await this.passwordService.hash(
      createUserDto.senha,
    );

    const user = this.usersRepository.create({
      ...createUserDto,
      email: createUserDto.email.trim().toLowerCase(),
      status: createUserDto.status ?? true,
      senha: hashedPassword,
      autorizoOfertas: createUserDto.autorizoOfertas ?? false,
    });

    try {
      const created = await this.usersRepository.save(user);
      return UserResponseDto.fromEntity(created);
    } catch (error) {
      this.handlePersistenceError(error);
    }
  }

  async findAll(): Promise<UserResponseDto[]> {
    const users = await this.usersRepository.find();
    return users.map((user) => UserResponseDto.fromEntity(user));
  }

  async findOne(id: string): Promise<UserResponseDto> {
    const user = await this.usersRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException('Usuario nao encontrado');
    }
    return UserResponseDto.fromEntity(user);
  }

  async update(
    id: string,
    updateUserDto: UpdateUserDto,
  ): Promise<UserResponseDto> {
    const partialUser: Partial<User> = {
      ...updateUserDto,
      ...(updateUserDto.email
        ? { email: updateUserDto.email.trim().toLowerCase() }
        : {}),
      ...(updateUserDto.senha
        ? {
            senha: await this.passwordService.hash(updateUserDto.senha),
          }
        : {}),
    };

    const user = await this.usersRepository.preload({
      id,
      ...partialUser,
    });

    if (!user) {
      throw new NotFoundException('Usuario nao encontrado');
    }

    try {
      const updated = await this.usersRepository.save(user);
      return UserResponseDto.fromEntity(updated);
    } catch (error) {
      this.handlePersistenceError(error);
    }
  }

  async remove(id: string): Promise<void> {
    const user = await this.usersRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException('Usuario nao encontrado');
    }
    await this.usersRepository.remove(user);
  }

  async findByEmailOrCpf(params: {
    email?: string;
    cpf?: string;
  }): Promise<UserResponseDto> {
    const normalizedEmail = params.email?.trim();
    const normalizedCpf = params.cpf?.trim();

    if (!normalizedEmail && !normalizedCpf) {
      throw new BadRequestException('Informe email ou CPF para a busca');
    }

    const query = this.usersRepository.createQueryBuilder('user');

    if (normalizedEmail) {
      query.where('LOWER(user.email) = LOWER(:email)', {
        email: normalizedEmail,
      });
    }

    if (normalizedCpf) {
      if (normalizedEmail) {
        query.orWhere('user.cpf = :cpf', { cpf: normalizedCpf });
      } else {
        query.where('user.cpf = :cpf', { cpf: normalizedCpf });
      }
    }

    const user = await query.getOne();

    if (!user) {
      throw new NotFoundException('Usuario nao encontrado');
    }

    return UserResponseDto.fromEntity(user);
  }

  async validateCredentials(
    email: string,
    senha: string,
  ): Promise<UserResponseDto> {
    const normalizedEmail = email.trim();
    const user = await this.usersRepository
      .createQueryBuilder('user')
      .where('LOWER(user.email) = LOWER(:email)', { email: normalizedEmail })
      .getOne();

    if (!user) {
      throw new UnauthorizedException('Credenciais invalidas');
    }

    const isValid = await this.passwordService.verify(senha, user.senha);
    if (!isValid) {
      throw new UnauthorizedException('Credenciais invalidas');
    }

    return UserResponseDto.fromEntity(user);
  }

  private handlePersistenceError(error: unknown): never {
    if (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      (error as { code?: string }).code === '23505'
    ) {
      throw new ConflictException('CPF ou email ja cadastrado');
    }

    throw error;
  }
}
