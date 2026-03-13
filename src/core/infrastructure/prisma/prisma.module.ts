import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

/**
 * 💡 Nota: Usamos @Global() para que PrismaService esté disponible 
 * para inyección en cualquier parte de la aplicación (ej., en repositorios)
 * sin tener que importarlo en cada módulo.
 */
@Global()
@Module({
  // Proveedores: Aquí definimos el servicio que queremos instanciar
  providers: [PrismaService],
  // Exportaciones: Hacemos que el servicio esté disponible fuera de este módulo
  exports: [PrismaService], 
})
export class PrismaModule {}