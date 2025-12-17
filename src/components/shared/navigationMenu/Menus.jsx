import React, { Fragment, useEffect, useState } from "react";
import { FiChevronRight } from "react-icons/fi";
import { Link, useLocation } from "react-router-dom";
import { menuList } from "@/utils/menuList";
// import getIcon from "@/utils/getIcon";

const Menus = () => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [openSubDropdown, setOpenSubDropdown] = useState(null);
  const [activeParent, setActiveParent] = useState("");
  const [activeChild, setActiveChild] = useState("");
  const { pathname } = useLocation();

  const handleMainMenu = (name) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  const handleDropdownMenu = (e, name) => {
    e.stopPropagation();
    setOpenSubDropdown(openSubDropdown === name ? null : name);
  };

  useEffect(() => {
    if (pathname !== "/") {
      const parts = pathname.split("/");
      setActiveParent(parts[1] || "");
      setActiveChild(parts[2] || "");
      setOpenDropdown(parts[1] || "");
      setOpenSubDropdown(parts[2] || null);
    } else {
      setActiveParent("dashboards");
      setOpenDropdown("dashboards");
    }
  }, [pathname]);

  return (
    <>
      {menuList.map(({ dropdownMenu, id, name, path, icon }) => (
        <li
          key={id}
          onClick={() => handleMainMenu(name)}
          className={`nxl-item nxl-hasmenu ${activeParent === name ? "active nxl-trigger" : ""}`}
        >
          <Link to={path} className="nxl-link text-capitalize">
            {/* <span className="nxl-micon">{getIcon(icon)}</span> */}
            <span className="nxl-mtext pl-1">{name}</span>
            <span className="nxl-arrow fs-16">
              <FiChevronRight />
            </span>
          </Link>

          {/* Dropdown Menu */}
          {dropdownMenu?.length > 0 && (
            <ul className={`nxl-submenu ${openDropdown === name ? "nxl-menu-visible" : "nxl-menu-hidden"}`}>
              {dropdownMenu.map(({ id, name, path, subdropdownMenu }) => (
                <Fragment key={id}>
                  {subdropdownMenu?.length ? (
                    <li
                      className={`nxl-item nxl-hasmenu ${activeChild === name ? "active" : ""}`}
                      onClick={(e) => handleDropdownMenu(e, name)}
                    >
                      <Link to={path} className="nxl-link text-capitalize">
                        <span className="nxl-mtext">{name}</span>
                        <span className="nxl-arrow">
                          <FiChevronRight />
                        </span>
                      </Link>

                      {/* Sub-dropdown */}
                      <ul className={`nxl-submenu ${openSubDropdown === name ? "nxl-menu-visible" : "nxl-menu-hidden"}`}>
                        {subdropdownMenu.map(({ id, name, path }) => (
                          <li key={id} className={`nxl-item ${pathname === path ? "active" : ""}`}>
                            <Link className="nxl-link text-capitalize" to={path}>
                              {name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ) : (
                    <li className={`nxl-item ${pathname === path ? "active" : ""}`}>
                      <Link className="nxl-link" to={path}>
                        {name}
                      </Link>
                    </li>
                  )}
                </Fragment>
              ))}
            </ul>
          )}
        </li>
      ))}
    </>
  );
};

export default Menus;
