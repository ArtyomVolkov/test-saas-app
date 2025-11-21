"use client";
import React, { useState, useEffect } from "react";

import { mergeClassNames } from "@/app/libs/helpers";

import "./style.css";

type SwitchProps = {
  checked?: boolean;
  disabled?: boolean;
};

const Switch: React.FC<SwitchProps> = ({ checked, disabled }) => {
  const [isChecked, setIsChecked] = useState(checked || false);
  useEffect(() => {
    setIsChecked(checked || false);
  }, [checked]);

  const onToggle = () => {
    if (disabled) {
      return;
    }
    setIsChecked(!isChecked);
  };

  return (
    <div
      className={mergeClassNames([
        "switch",
        isChecked && "checked",
        disabled && "disabled",
      ])}
      onClick={onToggle}
    >
      <span className="circle" />
    </div>
  );
};

export default Switch;
