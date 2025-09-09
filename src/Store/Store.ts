import { makeAutoObservable } from "mobx";
import * as companyApi from '../api/companyApi';
import * as contactApi from '../api/contactApi';

interface Company {
    id: string;
    name: string;
    [key: string]: any;
}

interface Contact {
    id: string;
    [key: string]: any;
}

class store {
    sideBar: boolean = false;
    modalType: string | null = null;
    cardType = {
        card1: false,
        card2: false,
        card3: false,
    };
    companyType = {
        BusinessEntity: false,
        CompanyType: false,
    };
    editingName: string = "";
    editingContractNo: string = "";
    editingContractDate: string = "";
    editingBusinessEntity: string = "";
    editingCompanyType: string[] = [];
    editingContact = {
        firstname: "",
        lastname: "",
        phone: "",
        email: ""
    };
    photos: { id: string; url: string }[] = [];
    company: Company | null = null;
    contact: Contact | null = null;
    token: string = "";
    loading: boolean = false;
    error: string | null = null;


    constructor() {
        makeAutoObservable(this)
    }

    SidebarActivity() {
        this.sideBar = !this.sideBar
    }

    OpenModal(type: string) {
        this.modalType = type
        if (type === "edit" && this.company) {
            this.editingName = this.company.name;
        }
    }

    setEditingName(name: string) {
        this.editingName = name;
    }

    CloseModal() {
        this.modalType = null
    }

    toggleCard(card: keyof typeof this.cardType) {
        this.cardType[card] = !this.cardType[card];
    }

    companyTypeActivity(type: keyof typeof this.companyType) {
        this.companyType[type] = !this.companyType[type];
    }

    formatDate(isoDate?: string) {
        if (!isoDate) return "";
        const date = new Date(isoDate);
        if (isNaN(date.getTime())) return "";
        const day = String(date.getDate()).padStart(2, "0");
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const year = date.getFullYear();
        return `${day}.${month}.${year}`;
    }

    setContractDateFromInput(value: string) {
        const parts = value.split(".");
        if (parts.length === 3) {
            const [day, month, year] = parts.map(Number);
            if (!isNaN(day) && !isNaN(month) && !isNaN(year)) {
                this.editingContractDate = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
            }
        }
    }

    setBusinessEntity(value: string) {
        this.editingBusinessEntity = value;
        this.companyType.BusinessEntity = false;
    }

    formatCompanyTypes(types?: string[]) {
        if (!types || types.length === 0) return "";
        return types
            .map((type) => {
                switch (type) {
                    case "funeral_home":
                        return "Funeral Home";
                    case "logistics_services":
                        return "Logistics services";
                    case "burial_care_contractor":
                        return "Burial care Contractor";
                    default:
                        return type;
                }
            })
            .join(", ");
    }


    formatPhone(phone?: string) {
        if (!phone) return "";
        const digits = phone.replace(/\D/g, "");
        if (digits.length < 11) return `+${digits}`;
        return `+${digits[0]} ${digits.slice(1, 4)} ${digits.slice(4, 7)} ${digits.slice(7, 11)}`;
    }

    initializeEditingFields() {
        if (this.company) {
            this.editingName = this.company.name;
            this.editingContractNo = this.company.contract?.no || "";
            this.editingContractDate = this.formatDate(this.company.contract?.issue_date || "");
            this.editingBusinessEntity = this.company.businessEntity || "";
            this.editingCompanyType = [...(this.company.type || [])];
        }
        if (this.contact) {
            this.editingContact = {
                firstname: this.contact.firstname || "",
                lastname: this.contact.lastname || "",
                phone: this.contact.phone || "",
                email: this.contact.email || ""
            };
        }
    }
    async login(username: string) {
        this.loading = true;
        this.error = null;
        try {
            const response = await fetch(`https://test-task-api.allfuneral.com/auth?user=${username}`);
            if (!response.ok) {
                throw new Error(`Ошибка авторизации: ${response.status}`);
            }
            const tokenHeader = response.headers.get("Authorization");
            if (!tokenHeader) throw new Error("Токен не получен от сервера");
            this.token = tokenHeader.replace("Bearer ", "");
        } catch (err: any) {
            this.error = err.message || "Ошибка авторизации";
            console.error(this.error);
        } finally {
            this.loading = false;
        }
    }

    logout() {
        this.token = "";
        this.company = null;
        this.contact = null;
    }


    async fetchCompany(id: string) {
        if (!this.token) return;
        this.loading = true;
        this.error = null;
        try {
            const data = await companyApi.getCompany(id, this.token);
            this.company = data;
            if (data.photos && Array.isArray(data.photos)) {
                this.photos = data.photos.map((img: any) => ({
                    id: img.name,
                    url: img.filepath
                }));
            }

        } catch (err: any) {
            this.error = err.message || "Ошибка получения компании";
        } finally {
            this.loading = false;
        }
    }
    async updateCompany(id: string, data: any) {
        if (!this.token) return;
        this.loading = true;
        this.error = null;
        try {
            const updated = await companyApi.updateCompany(id, data, this.token);
            this.company = updated;
        } catch (err: any) {
            this.error = err.message || "Ошибка обновления компании";
        } finally {
            this.loading = false;
        }
    }

    resetCompany() {
        this.company = {
            id: "",
            name: "",
            contract: { no: "", issue_date: "" },
            businessEntity: "",
            type: [],
        };
        this.contact = {
            id: "",
            firstname: "",
            lastname: "",
            phone: "",
            email: "",
        };
        this.editingName = "";
        StoreNew.photos.splice(0, StoreNew.photos.length);
    }

    async deleteCompany(id?: string) {
        this.loading = true;
        this.error = null;
        try {
            if (id && this.token) {
                await companyApi.deleteCompany(id, this.token);
            }
        } catch (err: any) {
            this.error = err.message || "Ошибка при удалении компании";
            console.error("Ошибка удаления:", this.error);
        } finally {
            this.loading = false;
        }
        this.resetCompany();
        this.modalType = null;
    }

    async updateCompanyName() {
        if (!this.company) return;

        this.company.name = this.editingName;
    }

    async fetchContact(id: string) {
        if (!this.token) return;
        this.loading = true;
        this.error = null;
        try {
            const data = await contactApi.getContact(id, this.token);
            this.contact = data;
        } catch (err: any) {
            this.error = err.message || "Ошибка получения контакта";
        } finally {
            this.loading = false;
        }
    }

    async updateContact(id: string, data: any) {
        if (!this.token) return;
        this.loading = true;
        this.error = null;
        try {
            const updated = await contactApi.updateContact(id, data, this.token);
            this.contact = updated;
            return updated;
        } catch (err: any) {
            this.error = err.message || "Ошибка обновления контакта";
            console.error(this.error);
            return null;
        } finally {
            this.loading = false;
        }
    }

    async uploadPhoto(file: File) {
        if (!this.token || !this.company?.id) return;
        const formData = new FormData();
        formData.append("file", file);

        try {
            const uploaded = await companyApi.uploadPhoto(this.company.id, formData, this.token);
            const newPhoto = {
                id: uploaded.name,         
                url: uploaded.filepath    
            };

            this.photos = [...this.photos, newPhoto];
        } catch (err: any) {
            console.error("Ошибка загрузки фото:", err);
        }
    }

    async deletePhoto(imageName: string) {
        if (!this.token || !this.company?.id) return;
        try {
            const response = await fetch(
                `https://test-task-api.allfuneral.com/companies/${this.company.id}/image/${imageName}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${this.token}`
                    }
                }
            );
            if (!response.ok) throw new Error("Ошибка удаления фото");
            this.photos = this.photos.filter(photo => photo.id !== imageName);
        } catch (err: any) {
            console.error("Ошибка удаления фото:", err.message);
        }
    }
}



export const StoreNew = new store();