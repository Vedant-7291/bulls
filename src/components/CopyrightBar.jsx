import React from "react";

const CopyrightBar = () => {
  return (
    <div className="bg-[#001F3F] text-white text-sm py-4 text-center">
      © {new Date().getFullYear()} Moradabad Bulls. All rights reserved.
    </div>
  );
};

export default CopyrightBar;
