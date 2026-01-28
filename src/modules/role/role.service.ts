import Role, { IRole } from "../../models/role.model";
import { BaseService } from "../../core/base.service";
import userModel from "../../models/user.model";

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

async assignRoleToUser(userId: string, roleId: string) {
  const user = await userModel.findById(userId);
  if (!user) return null;

  const role = await Role.findById(roleId);
  if (!role) return null;

  if (role.roleValue === 2) {
    throw new Error("Admin role cannot be assigned");
  }

  user.roleId = role._id;

  return user.save();
}
}
export const roleService = new RoleService()
