import React from 'react';
import { HashLink } from "react-router-hash-link";

const ButtonBlack = ({ children, onClick, className = '', to = '#' }) => {
    return (
        <HashLink
            onClick={onClick}
            to={to}
            className={`
                flex items-center justify-center
                bg-black text-white uppercase max-w-[300px]
                px-10 py-3 
                font-medium text-lg
                transition-all duration-300 ease-in-out
                hover:bg-gray-900 hover:shadow-xl hover:-translate-y-0.5
                active:scale-95
                ${className}
            `}
        >
            {children}
        </HashLink>
    );
};

export default ButtonBlack;
