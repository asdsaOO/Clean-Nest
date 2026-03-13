export class PermissionEntity {
  id: number;
  label: string; // Mapea Prisma.name
  code: string;
  icon?: string | null;
  parentCode?: string | null;

  parent?: PermissionEntity;
  children?: PermissionEntity[];

  constructor(permission: any) {
    this.id = permission.id;
    this.code = permission.code;
    this.label = permission.label ?? permission.name; // ★ CLAVE
    this.icon = permission.icon ?? null;
    this.parentCode = permission.parentCode ?? null;

    // Si vienen anidados:
    if (permission.children) {
      this.children = permission.children.map(
        (c: any) => new PermissionEntity(c),
      );
    }
  }
}
