"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

import "./style.css";

const Navbar = () => {
  const pathname = usePathname();

  return (
    <nav className="navbar">
      <ul className="nav-items">
        <li className="flex w-full">
          <Link
            className={`nav-item ${['/', '/dashboard'].includes(pathname) ? "active" : ""}`}
            href="/dashboard"
          >
            All Pipelines
          </Link>
        </li>
        <li className="flex w-full">
          <Link
            className={`nav-item ${
              pathname === "/tenant-activity" ? "active" : ""
            }`}
            href="/tenant-activity"
          >
            Tenant Activity
          </Link>
        </li>
        <li className="flex w-full">
          <Link
            className={`nav-item ${
              pathname === "/sync-history" ? "active" : ""
            }`}
            href="/sync-history"
          >
            Sync History
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
