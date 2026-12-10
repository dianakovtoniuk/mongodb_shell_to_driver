import React from 'react';

import './Input.css';

interface InputProps {
  label: string;
  elType?: 'input' | 'textarea';
  config: React.InputHTMLAttributes<HTMLInputElement> &
    React.TextareaHTMLAttributes<HTMLTextAreaElement>;
  onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

const input = (props: InputProps) => {
  let inputElement: React.ReactElement = <input {...props.config} onChange={props.onChange} />;
  if (props.elType === 'textarea') {
    inputElement = <textarea {...props.config} onChange={props.onChange} />;
  }
  return (
    <div className="input">
      <label>{props.label}</label>
      {inputElement}
    </div>
  );
};

export default input;
