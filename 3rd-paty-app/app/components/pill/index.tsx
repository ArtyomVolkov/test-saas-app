import React from "react";

import { mergeClassNames } from "@/app/libs/helpers";

import "./style.css";

type PillProps = {
  label: string;
  statusIcon?: boolean;
  className?: string;
};

const Pill: React.FC<PillProps> = ({ label, statusIcon, className }) => {
  return (
    <div className={mergeClassNames(["pill", className])}>
      {statusIcon && <span className="status-indicator" />}
      <span className="label">{label}</span>
    </div>
  );
};

export default Pill;
