console.log('📦 [Seeder] Archivo cargado correctamente.');

import { PrismaClient } from '@prisma/client';
import { PERMISSION_DATA_STRUCTURED } from './permission.data';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('\n🚀 Iniciando Seeder de base de datos...\n');

  try {
    console.log(
      '🧹 Limpiando tablas: User, Role, Permission, RolePermission...',
    );
    await prisma.rolePermission.deleteMany({});
    await prisma.permission.deleteMany({});
    await prisma.role.deleteMany({});
    await prisma.user.deleteMany({});
    console.log('✅ Tablas limpiadas correctamente.\n');
  } catch (error) {
    console.error('❌ Error limpiando tablas:', error);
    throw error;
  }

  try {
    console.log('🔧 Insertando permisos maestros jerárquicos...');

    let permissionsCount = 0;

    for (const group of PERMISSION_DATA_STRUCTURED) {

      const parent = await prisma.permission.upsert({
        where: { code: group.code },
        update: {
          name: group.name,
          description: group.description,
          parentCode: null,
          icon: group.icon ?? null,
        },
        create: {
          code: group.code,
          name: group.name,
          description: group.description,
          parentCode: null,
          icon: group.icon ?? null,
        },
      });

      permissionsCount++;

      if (group.children) {
        for (const child of group.children) {
          await prisma.permission.upsert({
            where: { code: child.code },
            update: {
              name: child.name,
              description: child.description,
              parentCode: parent.code,
              icon: null,
            },
            create: {
              code: child.code,
              name: child.name,
              description: child.description,
              parentCode: parent.code,
              icon: null,
            },
          });

          permissionsCount++;
        }
      }
    }

    console.log(`✅ Se insertaron ${permissionsCount} permisos.`);
    console.log(
      `📌 Ejemplo de Padre: ${PERMISSION_DATA_STRUCTURED[1]?.code}\n`,
    );
  } catch (error) {
    console.error('❌ Error insertando permisos:', error);
    throw error;
  }

  let adminRole;
  try {
    console.log('👑 Creando rol "Super Administrador"...');

    adminRole = await prisma.role.create({
      data: {
        code: 'super_admin',
        name: 'Super Administrador',
        description: 'Rol con acceso total al sistema.',
        isActive: true,
      },
    });

    console.log(`✅ Rol creado con ID: ${adminRole.id}\n`);
  } catch (error) {
    console.error('❌ Error creando rol:', error);
    throw error;
  }

  try {
    console.log('🔗 Asignando todos los permisos al rol de Administrador...');

    const allPermissions = await prisma.permission.findMany({
      select: { id: true },
    });

    await prisma.$transaction(
      allPermissions.map((perm) =>
        prisma.rolePermission.create({
          data: {
            roleId: adminRole.id,
            permissionId: perm.id,
          },
        }),
      ),
    );

    console.log(`✅ ${allPermissions.length} permisos asignados.\n`);
  } catch (error) {
    console.error('❌ Error asignando permisos al rol:', error);
    throw error;
  }


  try {
    console.log('👤 Creando usuario administrador inicial...');

    const initialPassword = 'superpassword';
    const hashedPassword = await bcrypt.hash(initialPassword, 10);

    const superUser = await prisma.user.create({
      data: {
        email: 'admin@mail.com',
        username: 'superuser',
        password: hashedPassword,
        fullName: 'Admin',
        isActive: true,
        roleId: adminRole.id,
      },
    });

    console.log('✅ Usuario creado correctamente:');
    console.log(`   📧 Email: ${superUser.email}`);
    console.log(`   👤 Username: ${superUser.username}`);
    console.log(`   🗝️ Contraseña: ${initialPassword}\n`);
  } catch (error) {
    console.error('❌ Error creando usuario inicial:', error);
    throw error;
  }

  console.log('🏁 Seeder completado sin errores 🎉\n');
}

main()
  .catch((e) => {
    console.error('💀 Error general en el Seeder:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    console.log('🔒 Prisma desconectado.\n');
  });
