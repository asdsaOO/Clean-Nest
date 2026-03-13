import { Prisma } from '@prisma/client';

export interface PermissionSeedGroup {
  code: string;
  name: string;
  description: string;
  icon?: string;
  children?: Prisma.PermissionCreateInput[];
}

export const PERMISSION_DATA_STRUCTURED: PermissionSeedGroup[] = [
  {
    code: 'is_superuser',
    name: 'Acceso Total al Sistema',
    description: 'Acceso sin restricciones a todas las funcionalidades.',
    icon: 'pi-shield',
  },

  // -------------------------------------------------------------
  // MÓDULO 1: GESTIÓN DE USUARIOS
  // -------------------------------------------------------------
  {
    code: 'gestion_usuarios',
    name: 'Gestión de Usuarios (Módulo)',
    description: 'Permite el acceso general al módulo de gestión de usuarios.',
    icon: 'pi-users',
    children: [
      {
        code: 'ver_usuarios',
        name: 'Ver Lista de Usuarios',
        description:
          'Permite acceder a la lista y detalles de todos los usuarios.',
      },
      {
        code: 'crear_usuarios',
        name: 'Crear Usuarios',
        description: 'Permite crear nuevas cuentas de usuario.',
      },
      {
        code: 'editar_usuarios',
        name: 'Editar Usuarios',
        description: 'Permite modificar la información de usuarios existentes.',
      },
      {
        code: 'eliminar_usuarios',
        name: 'Eliminar Usuarios',
        description: 'Permite eliminar cuentas de usuario.',
      },
      {
        code: 'asignar_roles_usuarios',
        name: 'Asignar Roles a Usuarios',
        description: 'Permite cambiar el rol asignado a cualquier usuario.',
      },
      {
        code: 'cambiar_clave_usuarios',
        name: 'Cambiar Clave de Usuarios',
        description:
          'Permite cambiar la clave de cualquier usuarios sin necesidad de la clave actual.',
      },
    ],
  },

  {
    code: 'gestion_roles',
    name: 'Gestión de Roles (Módulo)',
    description: 'Permite el acceso general al módulo de gestión de roles.',
    icon: 'pi-file-check',
    children: [
      {
        code: 'ver_roles',
        name: 'Ver Lista de Roles',
        description: 'Permite acceder a la lista y detalles de roles.',
      },
      {
        code: 'crear_roles',
        name: 'Crear Roles',
        description: 'Permite crear nuevos roles de usuario.',
      },
      {
        code: 'editar_roles',
        name: 'Editar Roles',
        description: 'Permite modificar el nombre y descripción de roles.',
      },
      {
        code: 'eliminar_roles',
        name: 'Eliminar Roles',
        description: 'Permite eliminar roles.',
      },
      {
        code: 'asignar_permisos_a_roles',
        name: 'Asignar Permisos a Roles',
        description: 'Permite editar la lista de permisos asociados a un rol.',
      },
      {
        code: 'ver_arbol_permisos',
        name: 'Ver Árbol de Permisos',
        description:
          'Permite acceder al listado maestro de todos los códigos de permiso.',
      },
    ],
  },

  {
    code: 'gestion_clientes',
    name: 'Gestión de Clientes (Módulo)',
    description: 'Permite administrar el catálogo principal de clientes.',
    icon: 'pi-building',
    children: [
      {
        code: 'ver_clientes',
        name: 'Ver Clientes',
        description:
          'Permite acceder a la lista y detalles individuales de los clientes.',
      },
      {
        code: 'crear_clientes',
        name: 'Crear Clientes',
        description: 'Permite registrar nuevos clientes en el sistema.',
      },
      {
        code: 'editar_clientes',
        name: 'Editar Clientes',
        description:
          'Permite modificar la información principal (nombre, teléfono, etc.) de un cliente existente.',
      },
      {
        code: 'toggle_clientes',
        name: 'Activar/Desactivar Clientes',
        description: 'Permite cambiar el estado (isActive) de un cliente.',
      },

      {
        code: 'ver_rep_clientes',
        name: 'Ver Rep. Clientes',
        description:
          'Permite acceder a la lista y detalles individuales de los clientes.',
      },
      {
        code: 'crear_rep_clientes',
        name: 'Crear Rep. Clientes',
        description: 'Permite registrar nuevos clientes en el sistema.',
      },
      {
        code: 'editar_rep_clientes',
        name: 'Editar Rep. Clientes',
        description:
          'Permite modificar la información principal (nombre, teléfono, etc.) de un cliente existente.',
      },
      {
        code: 'toggle_rep_clientes',
        name: 'Activar/Desactivar Rep. Clientes',
        description: 'Permite cambiar el estado (isActive) de un cliente.',
      },
    ],
  },

  {
    code: 'gestion_catalogos_clientes',
    name: 'Gestión de Catálogos de Clientes',
    description:
      'Permite administrar las tablas de referencia (Actividad, Tipo, Estado) para los Clientes.',
    icon: 'pi-briefcase',
    children: [
      // Permisos para ClientActivity
      {
        code: 'ver_actividades_cliente',
        name: 'Ver Catálogo: Actividades de Cliente',
        description: 'Permite listar las actividades de cliente.',
      },
      {
        code: 'crear_actividades_cliente',
        name: 'Crear Catálogo: Actividades de Cliente',
        description: 'Permite crear nuevas actividades de cliente.',
      },
      {
        code: 'editar_actividades_cliente',
        name: 'Editar Catálogo: Actividades de Cliente',
        description:
          'Permite actualizar el nombre de las actividades de cliente.',
      },
      {
        code: 'toggle_actividades_cliente',
        name: 'Activar/Desactivar Catálogo: Actividades de Cliente',
        description:
          'Permite cambiar el estado (isActive) de las actividades de cliente.',
      },

      // Permisos para ClientType
      {
        code: 'ver_tipos_cliente',
        name: 'Ver Catálogo: Tipos de Cliente',
        description: 'Permite listar los tipos de cliente.',
      },
      {
        code: 'crear_tipos_cliente',
        name: 'Crear Catálogo: Tipos de Cliente',
        description: 'Permite crear nuevos tipos de cliente.',
      },
      {
        code: 'editar_tipos_cliente',
        name: 'Editar Catálogo: Tipos de Cliente',
        description: 'Permite actualizar el nombre de los tipos de cliente.',
      },
      {
        code: 'toggle_tipos_cliente',
        name: 'Activar/Desactivar Catálogo: Tipos de Cliente',
        description:
          'Permite cambiar el estado (isActive) de los tipos de cliente.',
      },

      // Permisos para ClientStatus
      {
        code: 'ver_estados_cliente',
        name: 'Ver Catálogo: Estados de Cliente',
        description: 'Permite listar los estados de cliente.',
      },
      {
        code: 'crear_estados_cliente',
        name: 'Crear Catálogo: Estados de Cliente',
        description: 'Permite crear nuevos estados de cliente.',
      },
      {
        code: 'editar_estados_cliente',
        name: 'Editar Catálogo: Estados de Cliente',
        description: 'Permite actualizar el nombre de los estados de cliente.',
      },
      {
        code: 'toggle_estados_cliente',
        name: 'Activar/Desactivar Catálogo: Estados de Cliente',
        description:
          'Permite cambiar el estado (isActive) de los estados de cliente.',
      },
    ],
  },

  {
    code: 'configuracion_sistema',
    name: 'Configuracion del Sistema (Módulo)',
    description: 'Permite la configuración del sistema.',
    icon: 'pi-cog',
    children: [
      {
        code: 'ver_configuracion_politica_contraseñas',
        name: 'Ver Configuración Política de Contraseñas',
        description:
          'Permite visualizar la configuración de la política de contraseñas del sistema.',
      },
      {
        code: 'editar_configuracion_politica_contraseñas',
        name: 'Editar Configuración Política de Contraseñas',
        description:
          'Permite acceder y modificar la configuración de la política de contraseñas del sistema.',
      },
      {
        code: 'ver_configuracion_de_inactividad',
        name: 'Ver Configuración de Inactividad',
        description:
          'Permite visualizar la configuración de la política de inactividad del sistema.',
      },
      {
        code: 'editar_configuracion_de_inactividad',
        name: 'Editar Configuración de Inactividad',
        description:
          'Permite acceder y modificar la configuración de la política de inactividad del sistema.',
      },
      {
        code: 'ver_configuracion_de_intentos_de_inicio_de_sesion',
        name: 'Ver Configuración de Intentos de Inicio de Sesión',
        description:
          'Permite visualizar la configuración de los intentos máximos de inicio de sesión fallidos.',
      },
      {
        code: 'editar_configuracion_de_intentos_de_inicio_de_sesion',
        name: 'Editar Configuración de Intentos de Inicio de Sesión',
        description:
          'Permite acceder y modificar la configuración de los intentos máximos de inicio de sesión fallidos.',
      },
    ],
  },

  {
    code: 'gestion_logs',
    name: 'Gestión de Logs (Módulo)',
    description: 'Permite el acceso al módulo de logs.',
    icon: 'pi-history',
    children: [
      {
        code: 'ver_logs',
        name: 'Ver Logs de Auditoría',
        description:
          'Permite acceder a la tabla de registros de actividad del sistema.',
      },
    ],
  },
];
