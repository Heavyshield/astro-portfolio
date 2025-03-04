import "./Navbar.css"

export default function NavbarCard({ item, index ,activeTab, setActiveTab, setIsNavCollapse}) {  
  return (
    <li className="nav-item"  id="nav-toggle-link" key={index} onClick={() => {setActiveTab(item?.data?.name); setIsNavCollapse(true)}}>
      <a href={item?.data?.link} className="nav-link">
        <span className={`${activeTab === item?.data?.name ? "isActiveNav" : null}`}>{item?.data?.name}</span>
      </a>
    </li>
  );
}
