"use client";
import React from "react";

interface TabsProps {
  active: string;
  onChange: (tab: string) => void;
}

const Tabs: React.FC<TabsProps> = ({ active, onChange }) => {
  const tabs = ["Publish", "Draft", "Trash"];

  return (
    <div className="tabs tabs-boxed w-fit">
      {tabs.map((tab) => {
        const key = tab.toLowerCase();
        const isActive = active === key;
        return (
          <a
            key={tab}
            onClick={() => onChange(key)}
            className={`tab ${isActive ? "tab-active text-primary" : ""}`}
          >
            {tab}
          </a>
        );
      })}
    </div>
  );
};

export default Tabs;
