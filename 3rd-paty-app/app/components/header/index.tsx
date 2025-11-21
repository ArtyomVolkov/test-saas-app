import React from "react";
import Pill from "../pill";

import "./style.css";

type HeaderProps = {
};

const Header: React.FC<HeaderProps> = ({ }) => {
  return (
    <header className="app-header">
      <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold">Vendor Using SK8</h1>
        </div>
        <div className="flex items-center gap-2">
          <Pill label="Production" className="uppercase text-sm" />
          <Pill statusIcon={true} label="Powered by SK8" className="uppercase text-sm" />
        </div>
    </header>
  );
};

export default Header;
