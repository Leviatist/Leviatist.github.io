import { NavLink, Outlet } from "react-router";
import { useState } from "react";
// 

import './AppLayout.css'

export default function AppLayout() {
  // sider 的打开与关闭控制
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app">
      {sidebarOpen && (<div className="glass-overlay" onClick={() => setSidebarOpen(false)}/>)}
      <div className="app-header">
        <button className="menu-button" onClick={() => setSidebarOpen((open) => !open)}>
          2333
        </button>
        <p className="title"> LEV'S PAGE </p>
      </div>
      <aside className={`sidebar ${sidebarOpen ? "is-open" : ""}`}>
        <div className="app-header">
          <button className="menu-button" onClick={() => setSidebarOpen((open) => !open)}>
            2333 
          </button>
          <p className="title">DATASYN</p>
        </div>
        <NavLink to="/" end className={({ isActive }) => `rlink${isActive ? " active" : ""}`}>首页</NavLink>
      </aside>
      <main>
        <Outlet />
      </main>
    </div>
  );
}