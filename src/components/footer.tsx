import React, { useState } from "react";

const Footer: React.FC = () => {
  const [currentYear] = useState(() => new Date().getFullYear());

  return (
    <div className="relative mx-4 mb-2 flex border-gray-400">
      <p className="mt-2 line-clamp-3 text-center text-gray-400">
        © {currentYear} - Lukas W - Licensed under:{" "}
        <a
          href={"https://en.wikipedia.org/wiki/MIT_License"}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500"
        >
          MIT
        </a>
      </p>
    </div>
  );
};

export default Footer;
