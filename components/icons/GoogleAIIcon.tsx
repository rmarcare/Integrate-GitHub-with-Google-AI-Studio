
import React from 'react';

const GoogleAIIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    width="512"
    height="512"
    viewBox="0 0 512 512"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <defs>
      <linearGradient
        id="grad1"
        x1="0%"
        y1="0%"
        x2="100%"
        y2="100%"
      >
        <stop offset="0%" style={{ stopColor: '#89f7fe', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#66a6ff', stopOpacity: 1 }} />
      </linearGradient>
      <linearGradient
        id="grad2"
        x1="0%"
        y1="0%"
        x2="100%"
        y2="100%"
      >
        <stop offset="0%" style={{ stopColor: '#d299ff', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#f9cbff', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    <path
      d="M256 512C397.385 512 512 397.385 512 256C512 114.615 397.385 0 256 0C114.615 0 0 114.615 0 256C0 397.385 114.615 512 256 512Z"
      fill="url(#grad1)"
    />
    <path
      d="M401.333 202.667C395.748 190.151 384.848 181.859 373.333 181.333L261.333 176L213.333 69.3333C207.653 56.4011 192.347 56.4011 186.667 69.3333L138.667 176L26.6667 181.333C15.1517 181.859 4.25167 190.151 -1.33333 202.667C-6.91833 215.182 -1.485 229.83 11.3333 235.333L96 288L64 394.667C58.23 407.618 69.5433 421.333 82.6667 416L192 373.333L301.333 416C314.457 421.333 325.77 407.618 320 394.667L288 288L372.667 235.333C385.485 229.83 392.918 215.182 387.333 202.667"
      transform="translate(64,48)"
      fill="url(#grad2)"
    />
  </svg>
);

export default GoogleAIIcon;
