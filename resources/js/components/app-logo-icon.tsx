import React, { SVGAttributes } from 'react';

export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {
    return (
        <svg {...props} viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
            <rect width="40" height="40" rx="8" fill="#0b2545" />
            <text
                x="50%"
                y="54%"
                dominantBaseline="middle"
                textAnchor="middle"
                fill="#f59e0b"
                fontFamily="sans-serif"
                fontWeight="800"
                fontSize="14"
            >
                TM
            </text>
        </svg>
    );
}