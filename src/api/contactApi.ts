import { api } from './api';


export const getContact = async (id: string, token: string) => {
  const response = await api.get(`/contacts/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};


export const updateContact = async (id: string, data: any, token: string) => {
  const response = await api.patch(`/contacts/${id}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};
