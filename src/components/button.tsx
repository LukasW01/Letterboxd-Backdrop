import React from "react";

type Button = {
  event: () => void;
  text: string;
};

const Button: React.FC<Button> = (props: Button) => {
  return (
    <button
      type="button"
      className="mr-2 mb-0.5 ml-1 flex items-center justify-center rounded-lg border border-gray-600 bg-gray-800 px-1 py-2 text-sm font-medium text-gray-400 hover:bg-gray-700 focus:z-10 focus:ring-4 focus:ring-gray-700 focus:outline-hidden"
      onClick={props.event}
    >
      {props.text}
    </button>
  );
};

export default Button;
