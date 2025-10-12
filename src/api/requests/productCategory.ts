import api from "../axios";

export const getProductCategory = async (id : string) => {
  const response = await api.get(`/category/${id}`);
  return response.data;
};