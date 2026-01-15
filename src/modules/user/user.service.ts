import user from "../../models/user.model";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Role from "../../models/role.model";

/* ---------- REGISTER ---------- */
export const registerUser = async (email: string, password: string) => {
  const existingUser = await user.findOne({ email });
  if (existingUser) {
    throw new Error("User already exists");
  }

  const userRole = await Role.findOne({ roleName: "user" });
  if (!userRole) {
    throw new Error("User role not found");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await user.create({
    email,
    password: hashedPassword,
    roleId: userRole._id, 
  });

  return {
    id: newUser._id.toString(),
    email: newUser.email,
  };
};

/* ---------- LOGIN ---------- */
export const loginUser = async (email: string, password: string) => {
  const foundUser = await user
    .findOne({ email })
    .populate("roleId", "roleValue roleName");

  if (!foundUser) {
    throw new Error("Invalid credentials");
  }

  const isMatch = await bcrypt.compare(password, foundUser.password);
  if (!isMatch) {
    throw new Error("Invalid credentials");
  }

  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined");
  }

  const token = jwt.sign(
    {
     id: foundUser._id.toString(), // ✅ matches authenticate.ts
      roleValue: (foundUser.roleId as any).roleValue,
    },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  return token;
};

export const getAllUsers = async() => {
    try{
        const users = await user.find().select("-password");
        return users;
    }catch(error) {
        console.error("Error fetching users:", error);
    }
}

export const getUserById = async(userId : string) => {
    try{
        const userdata = await user.findById(userId).select("-password");
        return userdata;
    }catch(error) {
        console.error("Error fetching user:", error);
    }
}


export const changePassword = async(userId : string, newpassword:   string) => {
    try{

        if(!newpassword){
            throw new Error("New Password Required")
        }
        const hashed = await bcrypt.hash(newpassword , 10)
        return user.findByIdAndUpdate(userId, { password: hashed });
    }
    catch(error){
        console.error("Error changing password:", error);
    }
}



export const createsubadmin = async(email : string , password : string ) => {
   try{
    const subadminRole = await Role.findOne({ roleName: "sub-admin" });
    if(!subadminRole){
        throw new Error("Sub-admin role not found");
    }

    const hashedPassword = await bcrypt.hash(password , 10);
    const newSubadmin = new user({
        email : email,
        password : hashedPassword,
        roleId : subadminRole._id
    });

    newSubadmin.save();
    return newSubadmin;
   }catch(error){
    console.error("Error creating subadmin:", error);
   }
}


export const updateUserRole = async(userId : string , newRoleId : string) => {
    try{
        return user.findByIdAndUpdate( userId , { roleId : newRoleId }, { new : true } );
    }catch(errror) {
        console.error("Error updating user role:", errror);
    }
}

export const getProfile = async(userId : string) => {
    try{
        const profile = await user.findById(userId).select("-password").populate("roleId", "roleName roleValue -_id");
        return profile;
    }catch(error){
        console.error("Error fetching profile:", error);
    }
}