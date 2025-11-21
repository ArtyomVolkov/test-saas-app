import React from "react";
import Pill from "../pill";

import "./style.css";

type HeaderProps = {
};

const Header: React.FC<HeaderProps> = ({ }) => {
  return (
    <header className="app-header">
      <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold">SK8 Admin</h1>
          <Pill label="Pipelines" className="uppercase text-lg" />
        </div>
        <div className="status">
        </div>
    </header>
  );
};

export default Header;
