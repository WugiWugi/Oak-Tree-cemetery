import { Edit, Add, Delete, ChangesButtons } from "./buttons/Buttons"
import { observer } from "mobx-react-lite"
import { StoreNew } from "../../../Store/Store"
import { useEffect } from "react"
import { useState } from "react"


export const CompanyDetails = observer(() => {
    const [contractDateInput, setContractDateInput] = useState("");
    useEffect(() => {
        if (!StoreNew.token) {
            StoreNew.login("USERNAME").then(() => {
                StoreNew.fetchCompany("12");
            });
        } else {
            StoreNew.fetchCompany("12");
        }
    }, []);


    if (StoreNew.loading) {
        return (
            <div className="organizationinfo__aboutcompany-main-companydetails skeleton">
                <div className="skeleton-line title" />
                <div className="skeleton-line short" />
                <div className="skeleton-line long" />
            </div>
        )
    }

    const company = StoreNew.company;

    const companyTypes = [
        { key: "funeral_home", label: "Funeral Home" },
        { key: "logistics_services", label: "Logistics services" },
        { key: "burial_care_contractor", label: "Burial care Contractor" },
    ];

    return (
        <div className="organizationinfo__aboutcompany-main-companydetails">
            {StoreNew.cardType.card1 ?
                <>
                    <div className="organizationinfo__aboutcompany-main-companydetails-titlecontainer">
                        <h3 className="organizationinfo__aboutcompany-main-companydetails-titlecontainer-title">Company Details</h3>
                        <ChangesButtons onClick={() => {
                            StoreNew.initializeEditingFields();
                            StoreNew.toggleCard("card1")
                        }}
                            onSave={() => {
                                if (!StoreNew.company) {
                                    StoreNew.company = {
                                        id: "",
                                        name: "",
                                        contract: { no: "", issue_date: "" },
                                        businessEntity: "",
                                        type: []
                                    };
                                }

                                StoreNew.company.contract = {
                                    no: StoreNew.editingContractNo,
                                    issue_date: StoreNew.editingContractDate
                                };
                                StoreNew.company.businessEntity = StoreNew.editingBusinessEntity;
                                StoreNew.company.type = [...StoreNew.editingCompanyType];

                                StoreNew.toggleCard("card1");
                            }} />
                    </div>
                    <div className="organizationinfo__aboutcompany-main-companydetails-contentcontainer">
                        <p className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-informationname">Agreement number:</p>
                        <div className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-inputcontainer">
                            <input
                                type="text"
                                className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-inputcontainer-input"
                                value={StoreNew.editingContractNo}
                                onChange={(e) => {
                                    let value = e.target.value.replace(/\D/g, "");
                                    if (value.length > 4) {
                                        value = value.slice(0, 4) + "/" + value.slice(4);
                                    }
                                    if (value.length > 6) {
                                        value = value.slice(0, 6) + "-" + value.slice(6, 8);
                                    }
                                    if (value.length > 9) value = value.slice(0, 9);

                                    StoreNew.editingContractNo = value;
                                }}
                                placeholder="1624/2-24"
                                maxLength={9}
                            />
                            <p className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-inputcontainer-text">Date:</p>
                            <input
                                type="text"
                                className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-inputcontainer-input"
                                value={contractDateInput}
                                onChange={(e) => {
                                    let value = e.target.value.replace(/\D/g, "");
                                    if (value.length > 8) value = value.slice(0, 8);

                                    let formatted = "";
                                    if (value.length >= 2) formatted = value.slice(0, 2) + ".";
                                    else formatted = value;
                                    if (value.length >= 4) formatted += value.slice(2, 4) + ".";
                                    else if (value.length > 2) formatted += value.slice(2);
                                    if (value.length > 4) formatted += value.slice(4);

                                    setContractDateInput(formatted);
                                }}
                                onBlur={() => {
                                    const parts = contractDateInput.split(".");
                                    let day, month, year;
                                    if (parts.length === 3) {
                                        day = Number(parts[0]);
                                        month = Number(parts[1]);
                                        year = Number(parts[2]);
                                    }
                                    const now = new Date();
                                    if (
                                        !day || !month || !year ||
                                        day < 1 || day > 31 ||
                                        month < 1 || month > 12 ||
                                        year < 1000 || year > 9999
                                    ) {

                                        day = now.getDate();
                                        month = now.getMonth() + 1;
                                        year = now.getFullYear();
                                    }
                                    StoreNew.editingContractDate = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                                    setContractDateInput(`${String(day).padStart(2, "0")}.${String(month).padStart(2, "0")}.${year}`);
                                }}
                                placeholder="03.12.2024"
                                maxLength={10}
                            />
                        </div>
                        <p className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-informationname">Business entity:</p>
                        <div className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-companytypecontainer-childcontainer">
                            <div className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-companytypecontainer-childcontainer">
                                <div onClick={() => StoreNew.companyTypeActivity("BusinessEntity")}
                                    className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-companytypecontainer-childcontainer-companytype">{StoreNew.editingBusinessEntity || "Partnership"}</div>

                                {StoreNew.companyType.BusinessEntity && (
                                    <div className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-companytypecontainer-childcontainer-content">
                                        {["Sole Proprietorship", "Partnership", "Limited Liability Company"].map((item) => (
                                            <div className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-companytypecontainer-childcontainer-content-item" key={item} onClick={() => StoreNew.setBusinessEntity(item)}>
                                                <p className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-companytypecontainer-childcontainer-content-item-text">{item}</p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                        <p className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-informationname">Company type:</p>
                        <div className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-companytypecontainer-childcontainer">
                            <div className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-companytypecontainer-childcontainer">
                                <div onClick={() => StoreNew.companyTypeActivity("CompanyType")} className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-companytypecontainer-childcontainer-companytype">
                                    {StoreNew.editingCompanyType.length > 0
                                        ? StoreNew.formatCompanyTypes(StoreNew.editingCompanyType)
                                        : "Select company types"}
                                </div>

                                {StoreNew.companyType.CompanyType && (
                                    <div className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-companytypecontainer-childcontainer-content 
                  organizationinfo__aboutcompany-main-companydetails-contentcontainer-companytypecontainer-childcontainer-content_lower">

                                        {companyTypes.map((type) => (
                                            <div
                                                key={type.key}
                                                className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-companytypecontainer-childcontainer-content-item"
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={StoreNew.editingCompanyType.includes(type.key)}
                                                    onChange={(e) => {
                                                        if (e.target.checked) {
                                                            StoreNew.editingCompanyType.push(type.key);
                                                        } else {
                                                            StoreNew.editingCompanyType = StoreNew.editingCompanyType.filter(
                                                                (t) => t !== type.key
                                                            );
                                                        }
                                                    }}
                                                    className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-companytypecontainer-childcontainer-content-item-checkbox"
                                                />
                                                <p className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-companytypecontainer-childcontainer-content-item-text">
                                                    {type.label}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </>
                :
                <>
                    <div className="organizationinfo__aboutcompany-main-companydetails-titlecontainer">
                        <h3 className="organizationinfo__aboutcompany-main-companydetails-titlecontainer-title">Company Details</h3>
                        <Edit onClick={() => {
                            StoreNew.initializeEditingFields();
                            StoreNew.toggleCard("card1")
                        }} />
                    </div>
                    <div className="organizationinfo__aboutcompany-main-companydetails-contentcontainer">
                        <p className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-informationname">Agreement:</p>
                        <p className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-information">
                            {company?.contract?.no || ""} <span className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-information-fraction"> {company?.contract?.no ? "/" : ""} </span>
                            {StoreNew.formatDate(StoreNew.company?.contract?.issue_date)}
                        </p>
                        <p className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-informationname">Business entity:</p>
                        <p className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-information">{company?.businessEntity || ""}</p>
                        <p className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-informationname">Company type:</p>
                        <p className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-information">  {StoreNew.formatCompanyTypes(StoreNew.company?.type)}</p>
                    </div>
                </>
            }
        </div>
    )
})


export const Contacts = observer(() => {
    useEffect(() => {
        if (StoreNew.company?.contactId) {
            StoreNew.fetchContact(StoreNew.company.contactId);
        }
    }, [StoreNew.company]);

    if (StoreNew.loading) {
        return (
            <div className="organizationinfo__aboutcompany-main-companydetails skeleton">
                <div className="skeleton-line title" />
                <div className="skeleton-line short" />
                <div className="skeleton-line long" />
            </div>
        )
    }

    const contact = StoreNew.contact;
    return (
        <div className="organizationinfo__aboutcompany-main-companydetails">
            {StoreNew.cardType.card2 ?
                <>
                    <div className="organizationinfo__aboutcompany-main-companydetails-titlecontainer">
                        <h3 className="organizationinfo__aboutcompany-main-companydetails-titlecontainer-title">Company Details</h3>
                        <ChangesButtons
                            onClick={() => {
                                StoreNew.initializeEditingFields();
                                StoreNew.toggleCard("card2");
                            }}
                            onSave={async () => {

                                if (StoreNew.contact) {
                                    StoreNew.contact.firstname = StoreNew.editingContact.firstname;
                                    StoreNew.contact.lastname = StoreNew.editingContact.lastname;
                                    StoreNew.contact.phone = StoreNew.editingContact.phone;
                                    StoreNew.contact.email = StoreNew.editingContact.email;
                                }

     
                                if (StoreNew.company?.contactId) {
                                    await StoreNew.updateContact(StoreNew.company.contactId, StoreNew.editingContact);
                                }

                                StoreNew.toggleCard("card2");
                            }}
                        />
                    </div>
                    <div className="organizationinfo__aboutcompany-main-companydetails-contentcontainer">
                        <p className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-informationname">Agreement number:</p>
                        <input
                            type="text"
                            className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-input"
                            defaultValue={[StoreNew.editingContact.firstname, StoreNew.editingContact.lastname].filter(Boolean).join(" ")}
                            onBlur={(e) => {
                                const value = e.target.value.trim();
                                const firstSpace = value.indexOf(" ");
                                if (firstSpace === -1) {
                                    StoreNew.editingContact.firstname = value;
                                    StoreNew.editingContact.lastname = "";
                                } else {
                                    StoreNew.editingContact.firstname = value.slice(0, firstSpace);
                                    StoreNew.editingContact.lastname = value.slice(firstSpace + 1);
                                }
                            }}
                            maxLength={30}
                        />
                        <p className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-informationname">Business entity:</p>
                        <input
                            type="text"
                            className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-input"
                            value={StoreNew.editingContact.phone}
                            onChange={(e) =>
                                (StoreNew.editingContact.phone = e.target.value)
                            }
                            maxLength={11}
                        />

                        <p className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-informationname">Company type:</p>
                        <input
                            type="text"
                            className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-input"
                            value={StoreNew.editingContact.email}
                            onChange={(e) => (StoreNew.editingContact.email = e.target.value)}
                            maxLength={20}
                        />

                    </div>
                </>
                :
                <>
                    <div className="organizationinfo__aboutcompany-main-companydetails-titlecontainer">
                        <h3 className="organizationinfo__aboutcompany-main-companydetails-titlecontainer-title">Contacts</h3>
                        <Edit onClick={() => {
                            if (contact) {
                                StoreNew.editingContact = {
                                    firstname: contact.firstname || "",
                                    lastname: contact.lastname || "",
                                    phone: contact.phone || "",
                                    email: contact.email || "",
                                };
                            }
                            StoreNew.toggleCard("card2");
                        }} />
                    </div>
                    <div className="organizationinfo__aboutcompany-main-companydetails-contentcontainer">
                        <p className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-informationname">Responsible person:</p>
                        <p className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-information">{[contact?.firstname, contact?.lastname].filter(Boolean).join(" ") || ""}</p>
                        <p className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-informationname">Phone number:</p>
                        <p className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-information"> {StoreNew.formatPhone(StoreNew.contact?.phone)}</p>
                        <p className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-informationname">E-mail:</p>
                        <p className="organizationinfo__aboutcompany-main-companydetails-contentcontainer-information">{contact?.email || ""}</p>
                    </div></>}
        </div>
    )
})



export const Photos = observer(() => {

    if (StoreNew.loading) {
        return (
            <div className="organizationinfo__aboutcompany-main-companydetails skeleton">
                <div className="skeleton-line title" />
                <div className="skeleton-line short" />
                <div className="skeleton-line long" />
            </div>
        )
    }

    return (
        <div className="organizationinfo__aboutcompany-main-companydetails">
            <div className="organizationinfo__aboutcompany-main-companydetails-titlecontainer">
                <h3 className="organizationinfo__aboutcompany-main-companydetails-titlecontainer-title">Photos</h3>
                <Add />
            </div>

            <div className="organizationinfo__aboutcompany-main-companydetails-imagecontent">
                {StoreNew.photos.map((photo) => (
                    <div key={photo.id} className="organizationinfo__aboutcompany-main-companydetails-imagecontent-imagecontainer">
                        <img src={photo.url}
                            alt="img"
                            className="organizationinfo__aboutcompany-main-companydetails-imagecontent-imagecontainer-img" />
                        <Delete onClick={() => StoreNew.deletePhoto(photo.id)} />
                    </div>
                ))}
            </div>
        </div>
    );
});


