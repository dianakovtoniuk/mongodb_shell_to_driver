import React from 'react';

import './Button.css';

const button = (props: React.ButtonHTMLAttributes<HTMLButtonElement>) => <button className="button" {...props}>{props.children}</button>;

export default button;
