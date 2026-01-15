import Role from "../../models/role.model"


export const createRole = async(
    roleName:"admin" | "subadmin" | "user",
    roleValue : number
) =>{
    return await Role.create({roleName , roleValue})
}


export const getAllRoles = async() =>{
    return await Role.find();
}

export const getRoleByValue = async (roleValue: number) => {
  return await Role.findOne({ roleValue });
};