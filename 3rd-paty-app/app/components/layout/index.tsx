import React from "react";

import Header from "../header";
import Navbar from "../navbar";

import "./style.css";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="app-layout">
      <Header />
      <div className="content-area">
        <Navbar />
        <main>{children}</main>
      </div>
    </div>
  );
};

export default Layout;
