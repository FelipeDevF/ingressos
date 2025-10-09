import { Injectable } from '@nestjs/common';
import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'crypto';
import { promisify } from 'util';

const scrypt = promisify(scryptCallback);

@Injectable()
export class PasswordService {
  private readonly keyLength = 32;

  async hash(plainPassword: string): Promise<string> {
    const salt = randomBytes(16).toString('hex');
    const derivedKey = (await scrypt(plainPassword, salt, this.keyLength)) as Buffer;
    return `${salt}:${derivedKey.toString('hex')}`;
  }

  async verify(plainPassword: string, storedPassword: string): Promise<boolean> {
    const [salt, storedKey] = storedPassword.split(':');
    if (!salt || !storedKey) {
      throw new Error('Senha armazenada em formato invalido');
    }

    const derivedKey = (await scrypt(plainPassword, salt, this.keyLength)) as Buffer;
    const storedKeyBuffer = Buffer.from(storedKey, 'hex');

    if (derivedKey.length !== storedKeyBuffer.length) {
      return false;
    }

    return timingSafeEqual(derivedKey, storedKeyBuffer);
  }
}
