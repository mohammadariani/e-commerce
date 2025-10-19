import api from "../axios";

export const changeRoll = async (id:string)=>{
    const response = await api.patch(`users/role/${id}`);
    return response.data
}