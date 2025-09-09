import { observer } from "mobx-react-lite"
import { StoreNew } from "../../../Store/Store"

export const Modal = observer(() => {
    if (!StoreNew.modalType) return
    const { modalType } = StoreNew;
    return (
        <>
            <div className="editing" >
                <div className="editing__editingcontainer">
                    {modalType === "edit" && (<>
                        <h3 className="editing__editingcontainer-title">Specify the Organization's name</h3>
                        <input
                            type="text"
                            className="editing__editingcontainer-input"
                            placeholder="Eternal Rest Funeral Home"
                            value={StoreNew.editingName}
                            onChange={(e) => StoreNew.setEditingName(e.target.value)}
                            maxLength={30}
                        />
                        <div className="editing__editingcontainer-buttoncontainer">
                            <button onClick={() => StoreNew.CloseModal()} className="editing__editingcontainer-buttoncontainer-button">Cancel</button>
                            <button onClick={async () => {
                                await StoreNew.updateCompanyName();
                                StoreNew.CloseModal();
                            }} className="editing__editingcontainer-buttoncontainer-button editing__editingcontainer-buttoncontainer-button_black">Save changes</button>
                        </div></>)}
                    {modalType === "remove" && (<>
                        <h3 className="editing__editingcontainer-title">Remove the Organization?</h3>
                        <p className="editing__editingcontainer-description">Are you sure you want to remove this Organization?</p>
                        <div className="editing__editingcontainer-buttoncontainer">
                            <button onClick={() => StoreNew.CloseModal()} className="editing__editingcontainer-buttoncontainer-button">No</button>
                            <button onClick={async () => {
                                await StoreNew.deleteCompany(StoreNew.company?.id);
                            }} className="editing__editingcontainer-buttoncontainer-button editing__editingcontainer-buttoncontainer-button_black">Yes, remove</button>
                        </div>
                    </>)}
                </div>
            </div >
        </>
    )
})