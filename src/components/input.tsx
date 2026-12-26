import React from "react";

type Input = {
  value: string;
  setValue: (value: string) => void;
  event: (event: React.KeyboardEvent) => void;
  placeholder?: string;
};

const Input: React.FC<Input> = (props: Input) => {
  return (
    <input
      type="text"
      id="value"
      className="block h-9 flex-1 rounded-sm border border-gray-600 bg-gray-700 p-1 text-sm text-white placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500"
      placeholder={props.placeholder}
      value={props.value}
      onChange={(e: React.ChangeEvent<HTMLInputElement>): void => {
        props.setValue(e.target.value);
      }}
      onKeyUp={props.event}
    />
  );
};

export default Input;
