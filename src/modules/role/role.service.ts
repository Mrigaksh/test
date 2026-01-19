import Role, { IRole } from "../../models/role.model";
import { BaseService } from "../../core/base.service";

export class RoleService extends BaseService<IRole> {
  constructor() {
    super(Role);
  }

  async getRoleByValue(roleValue: number) {
    return this.model.findOne({ roleValue });
  }

  async createRole(roleName: string, roleValue: number) {
    if (!roleName || roleValue === undefined)
      throw new Error("roleName and roleValue required");

    const existing = await this.model.findOne({ roleName });
    if (existing) throw new Error("Role already exists");

    return this.model.create({ roleName, roleValue });
  }
}

export const roleService = new RoleService();
