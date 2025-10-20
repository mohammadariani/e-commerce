import api from "../axios";

export const updateUser = async (id:string, username:string , email:string , isAdmin:boolean)=>{
    const response = await api.put(`/user/${id}` , {username , email , isAdmin});
    return response.data
}