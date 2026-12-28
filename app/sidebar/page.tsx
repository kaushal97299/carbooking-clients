/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useState, useEffect } from "react";
import { isTokenExpired, logoutUser } from "../utils/Cauth";
import Link from "next/link";

import {
  Home,
  Package,
  RotateCcw,
  IndianRupee,
  FileText,
  Layers,
  ShieldCheck,
  CreditCard,
  Warehouse,
  Briefcase,
  Menu,
  X,
  HelpCircle,
  LogOut,
  User,
  CarFront,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

export default function Sidebar({
  collapsed,
  setCollapsed,
}: {
  collapsed: boolean;
  setCollapsed: (value: boolean) => void;
}) {
  const [open, setOpen] = useState(false);
  const [userEmail, setUserEmail] = useState<string>("");



/* ================= TOKEN EXPIRY WATCHER ================= */

useEffect(() => {

  const checkToken = () => {

    const token = localStorage.getItem("token");

    if (!token) return;

    if (isTokenExpired(token)) {
      logoutUser();
    }

  };

  // run once immediately
  checkToken();

  // run every 30 seconds
  const interval = setInterval(checkToken, 30000);

  return () => clearInterval(interval);

}, []);

  useEffect(() => {
    const email = localStorage.getItem("userEmail");
    if (email) setUserEmail(email);
  }, []);

const handleLogout = () => {
  logoutUser();
};

  return (
    <>
      {/* DESKTOP SIDEBAR */}
      <aside
       className={`
  hidden md:flex
  fixed left-0 top-0 bottom-0 z-40
  flex-col
  ${collapsed ? "w-20" : "w-60 lg:w-64"}
  bg-gradient-to-b from-[#020b0a] via-[#082421] to-[#020b0a]
  border-r border-white/[0.08]
  shadow-2xl
  transition-all duration-300 ease-in-out
`}
      >
        {/* LOGO */}
        {/* LOGO + TOGGLE */}
<div
  className={`
    h-[76px] shrink-0 flex items-center
    ${collapsed ? "flex-col justify-center gap-1 px-2" : "justify-between px-3"}
    border-b border-white/[0.08]
  `}
>
  <div className="flex items-center gap-2 overflow-hidden">

    <div className={`
      ${collapsed ? "w-9 h-9" : "w-10 h-10"}
      shrink-0 rounded-xl bg-emerald-400/10
      flex items-center justify-center
    `}>
      <CarFront className="w-6 h-6 text-emerald-400" />
    </div>

    {!collapsed && (
      <div className="whitespace-nowrap">
        <h2 className="text-base font-bold text-white">
          Car Booking
        </h2>
        <p className="text-[10px] text-emerald-400">
          Client Portal
        </p>
      </div>
    )}

  </div>

  <button
    onClick={() => setCollapsed(!collapsed)}
    title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
    aria-label={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
    className="p-1.5 rounded-lg text-gray-400 hover:text-emerald-400 hover:bg-white/10 transition"
  >
    {collapsed ? (
      <PanelLeftOpen size={18} />
    ) : (
      <PanelLeftClose size={18} />
    )}
  </button>

</div>

        {/* USER */}
       {/* USER */}
<div
  className={`
    px-3 py-4 border-b border-white/[0.08]
    ${collapsed ? "flex justify-center" : ""}
  `}
>
  <Link
    href="/profile"
    title={userEmail || "Profile"}
    className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/10 transition"
  >
    <User className="text-emerald-400 shrink-0" size={20} />

    {!collapsed && (
      <div className="min-w-0">
        <p className="text-[10px] text-gray-500">
          Logged in as
        </p>

        <p className="text-xs text-white truncate mt-1">
          {userEmail || "Loading..."}
        </p>
      </div>
    )}
  </Link>
</div>

        <div className="px-5 pt-4 pb-2 text-[10px] uppercase text-gray-400">
          Manage Business
        </div>

        {/* MENU */}
        {/* DESKTOP MENU */}
<nav className="flex-1 overflow-y-auto sidebar-scroll px-3 pb-4 space-y-1">

  <SidebarLink
    href="/dashboard"
    icon={<Home size={19} />}
    label="Dashboard"
    collapsed={collapsed}
  />

  <SidebarLink
    href="/order"
    icon={<Package size={19} />}
    label="Orders"
    collapsed={collapsed}
  />

  <SidebarLink
    href="/pricing"
    icon={<IndianRupee size={19} />}
    label="Pricing"
    collapsed={collapsed}
  />

  <SidebarLink
    href="/claims"
    icon={<FileText size={19} />}
    label="Claims"
    collapsed={collapsed}
  />

  <SidebarLink
    href="/inventory"
    icon={<Layers size={19} />}
    label="Inventory"
    collapsed={collapsed}
  />

  <SidebarLink
    href="/quality"
    icon={<ShieldCheck size={19} />}
    label="Quality"
    collapsed={collapsed}
  />

  <SidebarLink
    href="/payments"
    icon={<CreditCard size={19} />}
    label="Payments"
    collapsed={collapsed}
  />

  <SidebarLink
    href="/warehouse"
    icon={<Warehouse size={19} />}
    label="Warehouse"
    collapsed={collapsed}
  />

  <SidebarLink
    href="/services"
    icon={<Briefcase size={19} />}
    label="Services"
    collapsed={collapsed}
  />

</nav>

        {/* LOGOUT */}
        {/* DESKTOP LOGOUT */}
<div className="shrink-0 p-3 border-t border-white/10">

  <button
    onClick={handleLogout}
    title="Logout"
    className={`
      w-full flex items-center
      ${collapsed ? "justify-center" : "gap-3"}
      px-3 py-3 rounded-xl
      text-sm text-red-400
      hover:bg-red-500/10 hover:text-red-300
      transition
    `}
  >
    <LogOut size={19} />

    {!collapsed && <span>Logout</span>}

  </button>

</div>
      </aside>

      {/* MOBILE NAV */}
      <nav
        className="fixed bottom-0 left-0 right-0 bg-[#020b0a]
        text-gray-300 flex justify-around py-2 md:hidden
        border-t border-white/10 z-50"
      >
        <BottomLink href="/dashboard" icon={<Home size={18} />} label="Home" />
        <BottomLink href="/order" icon={<Package size={18} />} label="Orders" />
        <BottomLink href="/returns" icon={<RotateCcw size={18} />} label="Returns" />
        <BottomLink href="/help" icon={<HelpCircle size={18} />} label="Help" />

        <button
          onClick={() => setOpen(true)}
          className="flex flex-col items-center text-[10px]"
        >
          <Menu size={20} />
          More
        </button>
      </nav>

      {/* MOBILE DRAWER */}
      {open && (
        <div
          className="fixed inset-0 bg-black/60 z-50 md:hidden"
          onClick={() => setOpen(false)}
        >
          <aside
            className="absolute bottom-0 left-0 right-0 h-[85%]
            bg-[#020b0a] rounded-t-2xl p-4 border-t border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between mb-3">
              <h2 className="text-white text-sm font-semibold">
                Menu
              </h2>

              <X onClick={() => setOpen(false)} size={18} />
            </div>

            {/* USER */}
            <div className="mb-4 px-3 py-2 border border-white/10 rounded-lg">
              <p className="text-xs text-gray-400">Logged in as</p>

              <Link
                href="/profile"
                onClick={() => setOpen(false)}
                className="text-sm text-white truncate
                hover:text-emerald-300 transition"
              >
                {userEmail || "Loading..."}
              </Link>
            </div>

            <nav className="space-y-1 text-xs">
              <SidebarLink href="/dashboard" icon={<Home size={14} />} label="Dashboard" />
              <SidebarLink href="/order" icon={<Package size={14} />} label="Orders" />
              <SidebarLink href="/pricing" icon={<IndianRupee size={14} />} label="Pricing" />
              <SidebarLink href="/claims" icon={<FileText size={14} />} label="Claims" />
              <SidebarLink href="/inventory" icon={<Layers size={14} />} label="Inventory" />
              <SidebarLink href="/quality" icon={<ShieldCheck size={14} />} label="Quality" />
              <SidebarLink href="/payments" icon={<CreditCard size={14} />} label="Payments" />
              <SidebarLink href="/warehouse" icon={<Warehouse size={14} />} label="Warehouse" />
              <SidebarLink href="/services" icon={<Briefcase size={14} />} label="Services" />

              <button
                onClick={handleLogout}
                className="mt-4 w-full flex items-center gap-2 px-3 py-2
                text-xs text-red-400 hover:bg-red-500/20 rounded"
              >
                <LogOut size={14} />
                Logout
              </button>
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}

/* COMPONENTS */

function SidebarLink({
  href,
  icon,
  label,
  collapsed = false,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  collapsed?: boolean;
}) {
  return (
    <Link
      href={href}
      title={collapsed ? label : undefined}
      className={`
        flex items-center
        ${collapsed ? "justify-center px-2" : "gap-3 px-3"}
        py-3 rounded-xl
        text-gray-300 text-sm font-medium
        hover:bg-emerald-400/10
        hover:text-emerald-300
        transition-all duration-200
      `}
    >
      {icon}

      {!collapsed && (
        <span className="whitespace-nowrap">
          {label}
        </span>
      )}
    </Link>
  );
}
function BottomLink({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <Link
      href={href}
      className="flex flex-col items-center text-[10px]"
    >
      {icon}
      {label}
    </Link>
  );
}