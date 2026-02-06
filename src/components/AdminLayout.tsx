import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getUser, logout } from "../auth/auth";

import "../styles/ui.css";

type MenuItem = {
  label: string;
  path: string;
};

export default function AdminLayout({
  children,
  title,
}: {
  children: React.ReactNode;
  title: string;
}) {
  const nav = useNavigate();
  const loc = useLocation();
  const user = getUser();
  const [open, setOpen] = useState(false);

  const menu = useMemo<MenuItem[]>(() => {
    if (!user) return [{ label: "Login", path: "/login" }];

    if (user.role === "HRD") {
      return [
        { label: "Attendance Monitoring", path: "/hrd/attendance" },
        // next upgrade:
        // { label: 'Employees', path: '/hrd/employees' },
      ];
    }

    return [
      { label: "Check-in", path: "/employee/checkin" },
      { label: "History", path: "/employee/history" },
    ];
  }, [user]);

  function go(path: string) {
    nav(path);
    setOpen(false);
  }

  return (
    <div className="adminRoot">
      {/* Sidebar Desktop */}
      <aside className="sidebar">
        <div className="sidebarBrand">
          <div className="sidebarBrandTitle">WFH Attendance</div>
          <div className="sidebarBrandSub">
            {user ? `${user.email} (${user.role})` : "Not logged in"}
          </div>
        </div>

        <div className="sidebarMenu">
          {menu.map((m) => (
            <button
              key={m.path}
              className={`sidebarItem ${loc.pathname === m.path ? "active" : ""}`}
              onClick={() => go(m.path)}
            >
              {m.label}
            </button>
          ))}

          {user && (
            <button
              className="sidebarItem"
              onClick={() => {
                logout();
                nav("/login");
              }}
            >
              Logout
            </button>
          )}
        </div>
      </aside>

      {/* Main */}
      <div className="main">
        <div className="topbar">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button className="mobileMenuBtn" onClick={() => setOpen(true)}>
              ☰
            </button>
            <div className="topbarTitle">{title}</div>
          </div>

          <div style={{ fontSize: 12, opacity: 0.7 }}>
            {user ? user.email : ""}
          </div>
        </div>

        <div className="contentWrap">
          <div className="panel">{children}</div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {open && (
        <>
          <div className="drawerBackdrop" onClick={() => setOpen(false)} />
          <div className="drawer">
            <div className="drawerHeader">
              <div className="drawerTitle">Menu</div>
              <button className="iconBtn" onClick={() => setOpen(false)}>
                ✕
              </button>
            </div>

            <div className="menuList">
              {menu.map((m) => (
                <button
                  key={m.path}
                  className="menuItem"
                  onClick={() => go(m.path)}
                >
                  {m.label}
                </button>
              ))}

              {user && (
                <button
                  className="menuItem"
                  onClick={() => {
                    logout();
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
    </div>
  );
}
