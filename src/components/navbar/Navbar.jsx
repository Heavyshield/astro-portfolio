import { useState } from "react";
import NavbarCard from "./NavbarCard";

export default function Navbar(props) {
  const [activeTab, setActiveTab] = useState("Home");
  const [isNavCollapse, setIsNavCollapse] = useState(false)
  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark ftco_navbar ftco-navbar-light site-navbar-target"
      id="ftco-navbar"
    >
      <div className="container">
        <a className="navbar-brand" href="index.html">
          {props?.logo[0]?.data?.companyName}
        </a>
        <div className={` collapse navbar-collapse ${isNavCollapse && "block"}`} id="ftco-nav">
          <ul className="navbar-nav nav ml-auto">
            {props?.navbar?.map((item, index) => {
              return <NavbarCard key={index} item={item} index={index} activeTab={activeTab} setActiveTab={setActiveTab} setIsNavCollapse={setIsNavCollapse} />;
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
}
