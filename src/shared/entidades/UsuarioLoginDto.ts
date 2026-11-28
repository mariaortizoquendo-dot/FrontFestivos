import { Usuario } from './usuario';

export interface UsuarioLoginDto {
  token: string;
  usuario: Usuario;
}
