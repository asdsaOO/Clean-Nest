# NestJS + Prisma Project

Este proyecto está construido con **NestJS** y **Prisma** como ORM. Incluye un seed inicial de permisos y roles, autenticación, gestión de usuarios, roles y logs.

---

## Requisitos

- Node.js >= 18
- npm >= 9
- PostgreSQL (u otra base de datos soportada por Prisma)
- Git

---

## Instalación

1. Clonar el repositorio:

```bash
git clone https://github.com/CristhianSilvaMelgar/codevs-back.git
cd codevs_backend
```
Instalar dependencias:

```bash
npm install
```

Configurar variables de entorno

Crea un archivo .env en la raíz del proyecto y agrega tus variables, por ejemplo:

```
DATABASE_URL="postgresql://user:password@localhost:5432/db_name"
JWT_SECRET="tu_secreto_jwt"
```

Generar Prisma Client:

```bash
npx prisma generate dev
```

Ejecutar migraciones y seed de permisos:

```bash
npx prisma migrate dev
npx prisma db seed
```
Comandos útiles
Iniciar servidor en modo desarrollo:

```bash
npm run start:dev
```
Construir proyecto:

```bash
npm run build
```

Ejecutar Prisma Studio:

```bash
npx prisma studio
```
Reiniciar Prisma Client después de cambios en el schema:

```bash
npx prisma generate
```
Endpoints

Auth

Método	Ruta	Descripción

POST	/api/auth/login	Login de usuario
POST	/api/auth/logout	Logout de 
usuario
POST	/api/auth/refresh	Refresh de token JWT

Users
```
Método	Ruta	Descripción

GET	/api/users/me	Obtener información del usuario logueado
GET	/api/users	Listar todos los usuarios
POST	/api/users	Crear un nuevo usuario
GET	/api/users/{id}	Obtener usuario por ID
PATCH	/api/users/{id}	Actualizar usuario por ID
PATCH	/api/users/{id}/toggle	Activar/desactivar usuario
```
Roles
```
Método	Ruta	Descripción
GET	/api/roles/permissions/tree	Obtener árbol de permisos
GET	/api/roles	Listar todos los roles
POST	/api/roles	Crear un nuevo rol
GET	/api/roles/{id}	Obtener rol por ID
PATCH	/api/roles/{id}	Actualizar rol por ID
DELETE	/api/roles/{id}	Eliminar rol por ID
POST	/api/roles/{id}/toggle	Activar/desactivar rol
PATCH	/api/roles/{id}/permissions	Asignar permisos a un rol
```
Logs
```
Método	Ruta	Descripción
GET	/api/logs	Listar logs del sistema
```