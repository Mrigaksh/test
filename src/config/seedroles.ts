// src/config/seedRoles.ts
import Role from "../models/role.model";

export const seedRoles = async () => {
  const roles = [
    { roleName: "user", roleValue: 0 },
    { roleName: "sub-admin", roleValue: 1 },
    { roleName: "admin", roleValue: 2 },
  ];

  for (const r of roles) {
    const existing = await Role.findOne({ roleValue: r.roleValue });
    if (!existing) {
      await Role.create(r);
      console.log(`Seeded role: ${r.roleName}`);
    }
  }
};
