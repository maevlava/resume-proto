import React from "react";

type CircleToggleProps = {
    active: boolean;
};

export const CircleToggle: React.FC<CircleToggleProps> = ({ active }) => {
    return (
        <div
            className={`
        border-2 border-[#333333] bg-[#1F1F1F]
        rounded-full w-10 h-10 flex items-center justify-center
        transform transition-all duration-600 ease-in-out
        ${active ? "scale-95 rotate-90" : "scale-85 rotate-45"}
      `}
        >
      <span
          className={`
          text-orange-980 font-bold leading-none
          transition-transform duration-300 ease-in-out
          ${active ? "rotate-90" : "rotate-45"}
          text-2xl
        `}
      >
        {active ? "−" : "+"}
      </span>
        </div>
    );
};
