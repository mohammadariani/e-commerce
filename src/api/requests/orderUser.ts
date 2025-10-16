import api from '../axios';

export const getOrderUserAllMine = async () => {
  const response = await api.get('/orders/mine');
  return response.data;
};

export const getUserSingleOrder = async (id: string) => {
  const response = await api.get(`/orders/${id}`);
  return response.data;
};


