import { api } from './api';

export const getCompany = async (id: string, token: string) => {
  const response = await api.get(`/companies/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

export const updateCompany = async (id: string, data: any, token: string) => {
  const response = await api.patch(`/companies/${id}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};  

export const deleteCompany = async (id: string, token: string) => {
  const response = await api.delete(`/companies/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

export async function uploadPhoto(companyId: string, formData: FormData, token: string) {
    const response = await fetch(`https://test-task-api.allfuneral.com/companies/${companyId}/image`, {
        method: "POST",
        headers: {
            Authorization: `Bearer ${token}`
        },
        body: formData
    });
    if (!response.ok) throw new Error("Ошибка загрузки фото");
    return response.json(); 
}

export async function deletePhoto(companyId: string, imageName: string, token: string) {
    const response = await fetch(
        `https://test-task-api.allfuneral.com/companies/${companyId}/image/${imageName}`,
        {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    if (!response.ok) throw new Error("Ошибка удаления фото");
    return response.json(); 
}

