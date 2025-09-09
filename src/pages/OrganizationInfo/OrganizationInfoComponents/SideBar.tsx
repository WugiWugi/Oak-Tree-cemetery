import "../scss/sideBar.scss"
import { observer } from "mobx-react-lite";
import { StoreNew } from "../../../Store/Store"
import logo from "../../../assets/logo/oakTreeLogo.svg";
import company from "../../../assets/icons/Company.svg"
import search from "../../../assets/icons/Search.svg"
import setting from "../../../assets/icons/Settings.svg"
import signOut from "../../../assets/icons/SignOut.svg"

export const SideBar = observer(() => {
    return (
        <div className="sidebar">

            <div className="sidebar__navigation">
                <div className="sidebar__navigation-content">
                    <div className="sidebar__navigation-content-tabs">
                        <button className="sidebar__navigation-content-tabs-button"><img src={logo} alt="logo" className="sidebar__navigation-content-tabs-button-logo" /></button>
                        <button onClick={() => StoreNew.SidebarActivity()} className={`sidebar__navigation-content-tabs-button ${StoreNew.sideBar ? "sidebar__navigation-content-tabs-button_active" : ""}`}>
                            <img src={company} alt="company" className="sidebar__navigation-content-tabs-button-icon" />
                        </button>
                        <button className="sidebar__navigation-content-tabs-button"><img src={search} alt="search" className="sidebar__navigation-content-tabs-button-icon" /></button>
                    </div>
                    <div className="sidebar__navigation-content-footer">
                        <button className="sidebar__navigation-content-tabs-button"><img src={setting} alt="setting" className="sidebar__navigation-content-tabs-button-icon" /></button>
                        <button className="sidebar__navigation-content-tabs-button"><img src={signOut} alt="signOut" className="sidebar__navigation-content-tabs-button-icon" /></button>
                    </div>
                </div>
            </div>

            <div className={`sidebar__workspace ${StoreNew.sideBar ? "sidebar__workspace_active" : ""}`}>
                <div className="sidebar__workspace-header">
                    <div className="sidebar__workspace-textcontainer">
                        <h2 className="sidebar__workspace-textcontainer-title">Oak Tree cemetery</h2>
                        <h3 className="sidebar__workspace-textcontainer-subtitle">Process Manager</h3>
                    </div>
                    <div className="sidebar__workspace-buttoncontainer">
                        <button className="sidebar__workspace-buttoncontainer-button sidebar__workspace-buttoncontainer-button_active">
                            Organizations</button>
                        <button className="sidebar__workspace-buttoncontainer-button">
                            Contractors</button>
                        <button className="sidebar__workspace-buttoncontainer-button">
                            Clients</button>
                    </div>
                </div>
                <div className="sidebar__workspace-footer">
                    <p className="sidebar__workspace-footer-text">All Funeral Services © 2015-2025</p>
                </div>
            </div>
        </div>
    )
})