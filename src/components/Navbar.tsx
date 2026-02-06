import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUser, logout } from "../auth/auth";

import "../styles/ui.css";

type MenuItem = {
  label: string;
  path: string;
};

export default function Navbar() {
  const nav = useNavigate();
  const user = getUser();
  const [open, setOpen] = useState(false);

  const menuItems = useMemo<MenuItem[]>(() => {
    if (!user) return [{ label: "Login", path: "/login" }];

    if (user.role === "HRD") {
      return [
        { label: "Attendance Monitoring", path: "/hrd/attendance" },

        // { label: 'Employees Master', path: '/hrd/employees' },
      ];
    }

    return [{ label: "Employee Check-in", path: "/employee/checkin" }];
  }, [user]);

  return (
    <>
      <div className="navbar">
        <div className="navInner">
          <div
            className="brand"
            onClick={() => nav("/")}
            style={{ cursor: "pointer" }}
          >
            <div className="brandTitle">WFH Attendance</div>
            <div className="brandSub">
              {user ? `${user.email} (${user.role})` : "Not logged in"}
            </div>
          </div>

          <button
            className="iconBtn"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            ☰
          </button>
        </div>
      </div>

      {open && (
        <>
          <div className="drawerBackdrop" onClick={() => setOpen(false)} />

          <div className="drawer">
            <div className="drawerHeader">
              <div className="drawerTitle">Menu</div>
              <button
                className="iconBtn"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
              >
                ✕
              </button>
            </div>

            <div className="menuList">
              {menuItems.map((item) => (
                <button
                  key={item.path}
                  className="menuItem"
                  onClick={() => {
                    setOpen(false);
                    nav(item.path);
                  }}
                >
                  {item.label}
                </button>
              ))}

              {user && (
                <button
                  className="menuItem"
                  onClick={() => {
                    logout();
                    setOpen(false);
                    nav("/login");
                  }}
                >
                  Logout
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}
