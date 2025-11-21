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
            My Pipelines
          </Link>
        </li>
        <li className="flex w-full">
          <Link
            className={`nav-item ${
              pathname === "/analytics" ? "active" : ""
            }`}
            href="/analytics"
          >
            Analytics
          </Link>
        </li>
        <li className="flex w-full">
          <Link
            className={`nav-item ${
              pathname === "/billing" ? "active" : ""
            }`}
            href="/billing"
          >
            Billing
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
