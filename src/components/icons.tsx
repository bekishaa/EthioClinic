import type { SVGProps } from "react";

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M4 15h2" />
      <path d="M4 9h2" />
      <path d="M10 3h4" />
      <path d="M10 21h4" />
      <path d="M18 9h2" />
      <path d="M18 15h2" />
      <rect width="16" height="18" x="4" y="3" rx="2" />
      <path d="M8 9h8" />
      <path d="M8 15h8" />
    </svg>
  ),
};
