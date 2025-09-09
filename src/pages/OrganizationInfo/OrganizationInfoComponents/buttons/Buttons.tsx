import { observer } from "mobx-react-lite"
import { StoreNew } from "../../../../Store/Store"

type EditProps = {
    onClick: () => void;
    onSave?: () => void;
};


export const Edit: React.FC<EditProps> = observer(({ onClick }) => {
    return (
        <button onClick={onClick} className="organizationinfo__aboutcompany-main-companydetails-titlecontainer-button">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7.24112 16.875H3.75C3.58424 16.875 3.42527 16.8092 3.30806 16.6919C3.19085 16.5747 3.125 16.4158 3.125 
      16.25V12.7589C3.125 12.6768 3.14117 12.5955 3.17258 12.5197C3.20398 12.4439 3.25002 12.375 3.30806 12.3169L12.6831 2.94195C12.8003 2.82474 
      12.9592 2.75889 13.125 2.75889C13.2908 2.75889 13.4497 2.82474 13.5669 2.94195L17.0581 6.43306C17.1753 6.55027 17.2411 6.70924 17.2411 6.875C17.2411 
      7.04076 17.1753 7.19974 17.0581 7.31695L7.68306 16.6919C7.62502 16.75 7.55612 16.796 7.48029 16.8274C7.40447 16.8588 7.32319 16.875 7.24112 16.875Z"
                    stroke="#3B3B3B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M10.625 5L15 9.375" stroke="#3B3B3B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M7.46011 16.8351L3.16479 12.5397" stroke="#3B3B3B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <span className="organizationinfo__aboutcompany-main-companydetails-titlecontainer-button-text">
                Edit
            </span>
        </button>
    );
});

export const ChangesButtons: React.FC<EditProps> = observer(({ onClick, onSave }) => {
    return (
        <>
            <div className="organizationinfo__aboutcompany-main-companydetails-titlecontainer-buttoncontainer">
                <button onClick={onSave} className="organizationinfo__aboutcompany-main-companydetails-titlecontainer-buttoncontainer-button 
                organizationinfo__aboutcompany-main-companydetails-titlecontainer-buttoncontainer-button_save">
                    <span className="organizationinfo__aboutcompany-main-companydetails-titlecontainer-buttoncontainer-button 
                    organizationinfo__aboutcompany-main-companydetails-titlecontainer-buttoncontainer-button-text">Save changes</span>
                </button>
                <button onClick={onClick} className="organizationinfo__aboutcompany-main-companydetails-titlecontainer-buttoncontainer-button 
                organizationinfo__aboutcompany-main-companydetails-titlecontainer-buttoncontainer-button_cancel">
                    <span className="organizationinfo__aboutcompany-main-companydetails-titlecontainer-buttoncontainer-button 
                    organizationinfo__aboutcompany-main-companydetails-titlecontainer-buttoncontainer-button-text">Cancel</span>
                </button>
            </div>
        </>
    );
});


export const Add: React.FC = observer(() => {

    const handleClick = () => {
        const input = document.createElement("input");
        input.type = "file";
        input.accept = "image/*";

        input.onchange = async (e: Event) => {
            const target = e.target as HTMLInputElement;
            const file = target.files?.[0];
            if (!file) return;
            if (file.size > 5_000_000) { 
                alert("Файл слишком большой, максимум 5MB");
                return;
            }
            try {
                await StoreNew.uploadPhoto(file);
            } catch (err) {
                alert("Ошибка при загрузке фото: " + err);
            }
        };

        input.click();
    };

    return (
        <button
            onClick={handleClick}
            className="organizationinfo__aboutcompany-main-companydetails-titlecontainer-button"
        >
            <svg width={20} height={20} viewBox="0 0 16 16" fill="none">
                <path
                    d="M14.667 7.66665V9.73331C14.667 11.2268 14.667 11.9735 14.3763 12.544C14.1206 13.0457 13.7127 13.4537 13.2109 13.7093C12.6405 14 11.8938 14 10.4003 14H5.60029C4.10681 14 3.36008 14 2.78964 13.7093C2.28788 13.4537 1.87993 13.0457 1.62427 12.544C1.33362 11.9735 1.33362 11.2268 1.33362 9.73331V6.26665C1.33362 4.77317 1.33362 4.02644 1.62427 3.45601C1.87993 2.95424 2.28788 2.54629 2.78964 2.29063C3.36008 1.99998 4.10681 1.99998 5.60029 1.99998H8.33362M12.667 5.33331V1.33331M10.667 3.33331H14.667M10.667 7.99998C10.667 9.47274 9.47305 10.6666 8.00029 10.6666C6.52753 10.6666 5.33362 9.47274 5.33362 7.99998C5.33362 6.52722 6.52753 5.33331 8.00029 5.33331C9.47305 5.33331 10.667 6.52722 10.667 7.99998Z"
                    stroke="#3B3B3B"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
            <span className="organizationinfo__aboutcompany-main-companydetails-titlecontainer-button-text">
                Add
            </span>
        </button>
    );
});




export const Delete: React.FC<EditProps> = observer(({ onClick }) => {
    return (
        <button
            onClick={onClick}
            className="organizationinfo__aboutcompany-main-companydetails-imagecontent-imagecontainer-button"
        >
            <svg width="20" height="20" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M13.4998 3.5L2.49976 3.50001" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M6.5 6.5V10.5" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M9.5 6.5V10.5" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12.5 3.5V13C12.5 13.1326 12.4473 13.2598 12.3536 13.3536C12.2598 13.4473 12.1326 13.5 12 13.5H4C3.86739 13.5 3.74021 13.4473 3.64645 13.3536C3.55268 13.2598 3.5 13.1326 3.5 13V3.5" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M10.5 3.5V2.5C10.5 2.23478 10.3946 1.98043 10.2071 1.79289C10.0196 1.60536 9.76522 1.5 9.5 1.5H6.5C6.23478 1.5 5.98043 1.60536 5.79289 1.79289C5.60536 1.98043 5.5 2.23478 5.5 2.5V3.5" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </button>
    );
});