import {
  Controller,
  Post,
  Body,
  Res,
  Req,
  HttpCode,
  HttpStatus,
  UseGuards,
  UnauthorizedException,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Public } from '../../../../core/application/decorators/public.decorator';
import type { Response, Request } from 'express';
import { LoginDto } from '../../application/dtos/login.dto';
import { LoginUseCase } from '../../application/use-cases/login.use-case';
import { LogoutUseCase } from '../../application/use-cases/logout.use-case';
import { RefreshTokenUseCase } from '../../application/use-cases/refresh-token.use-case';
import { RefreshTokenGuard } from '../../../../core/application/guards/refresh-token.guard';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly loginUseCase: LoginUseCase,
    private readonly logoutUseCase: LogoutUseCase,
    private readonly refreshTokenUseCase: RefreshTokenUseCase,
  ) {}

  @Post('login')
  @Public()
  @HttpCode(HttpStatus.OK)
  async login(
    @Body() loginDto: LoginDto,
    @Res({ passthrough: true }) res: Response,
    @Req() req: Request,
  ) {
    const { user, accessToken, refreshToken } = await this.loginUseCase.execute(
      loginDto,
      req,
    );

    this.setAuthCookies(res, accessToken, refreshToken, user.id);

    return {
      message: 'Login exitoso',
      user,
    };
  }

  @Post('logout')
  @Public()
  @HttpCode(HttpStatus.OK)
  async logout(@Res({ passthrough: true }) res: Response, @Req() req: Request) {
    const userId = req.user ? (req.user as any).id : null;

    await this.logoutUseCase.execute(userId, req);
    this.clearAuthCookies(res);

    return { message: 'Logout exitoso' };
  }

  @Post('refresh')
  @Public()
  @HttpCode(HttpStatus.OK)
  // APLICAR GUARD DE REFRESH TOKEN
  @UseGuards(RefreshTokenGuard)
  async refreshToken(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    // El Guard ya valida existencia y expiración
    const refreshToken = req.cookies['refresh_token'];

    try {
      const { newAccessToken } = await this.refreshTokenUseCase.execute(
        refreshToken,
        req,
      );

      // Solo actualizamos la cookie de access token
      this.setAccessTokenCookie(res, newAccessToken);

      return { message: 'Token renovado' };
    } catch (e) {
      this.clearAuthCookies(res);
      throw e; // Re-lanzamos el error (ej. token revocado)
    }
  }

  // --- Private Helpers (Infraestructura HTTP) ---

  private setAccessTokenCookie(res: Response, accessToken: string) {
    res.cookie('access_token', accessToken, {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
      maxAge: 300 * 1000, // 5 min
      path: '/',
    });
  }

  private setAuthCookies(
    res: Response,
    accessToken: string,
    refreshToken: string,
    userId: number,
  ) {
    const options = {
      httpOnly: true,
      secure: false, // TRUE en producción
      sameSite: 'lax' as const,
      path: '/',
    };

    res.cookie('access_token', accessToken, { ...options, maxAge: 300 * 1000 });
    res.cookie('refresh_token', refreshToken, {
      ...options,
      maxAge: 86400 * 1000,
    });
    res.cookie('user_id', String(userId), { ...options, maxAge: 86400 * 1000 });
  }

  private clearAuthCookies(res: Response) {
    const options = {
      httpOnly: true,
      secure: false,
      sameSite: 'lax' as const,
      path: '/',
    };
    res.clearCookie('access_token', options);
    res.clearCookie('refresh_token', options);
    res.clearCookie('user_id', options);
  }
}
