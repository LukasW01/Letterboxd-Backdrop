import React from "react";

type Button = {
    event: () => void;
    text: string;
};

const Button: React.FC<Button> = (props: Button) => {
    return (
        <button
            type="button" className="py-2 px-1 mr-2 mb-0.5 text-sm ml-1 font-medium focus:outline-hidden rounded-lg border focus:z-10 focus:ring-4 focus:ring-gray-700 bg-gray-800 text-gray-400 border-gray-600 hover:bg-gray-700 flex items-center justify-center"
            onClick={props.event}
        >
            {props.text}
        </button>
    );
};

export default Button;
