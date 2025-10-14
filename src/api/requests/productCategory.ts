import api from "../axios";

export const getProductCategory = async (id : string | number) => {
  const response = await api.get(`/category/${id}`);
  return response.data;
};