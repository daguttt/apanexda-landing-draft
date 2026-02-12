import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function SparkleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 2.5 14.1 9l6.4 2.1-6.4 2.1-2.1 6.4-2.1-6.4L3.5 11.1 9.9 9 12 2.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M7.6 3.6c.5-.5 1.2-.7 1.9-.4l2.2 1c.9.4 1.3 1.4 1.1 2.3l-.5 1.8a1 1 0 0 0 .2.9l2.6 2.6a1 1 0 0 0 .9.2l1.8-.5c.9-.2 1.9.2 2.3 1.1l1 2.2c.3.7.1 1.4-.4 1.9l-1.6 1.6c-.7.7-1.7 1-2.7.8C9.5 19.7 4.3 14.5 3.2 7.9c-.2-1 .1-2 .8-2.7l1.6-1.6Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function UserIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 20a8 8 0 0 1 16 0"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HomeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1v-9.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BriefcaseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m-8 0h8m-8 0H5a2 2 0 0 0-2 2v8.5a2.5 2.5 0 0 0 2.5 2.5h13a2.5 2.5 0 0 0 2.5-2.5V9a2 2 0 0 0-2-2h-3"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HandIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M7.2 11.2V7.8a1.8 1.8 0 1 1 3.6 0v2.6m0 .8V6.5a1.8 1.8 0 1 1 3.6 0v5m0 .4V8.2a1.8 1.8 0 1 1 3.6 0v7.1c0 3.1-2.5 5.7-5.7 5.7H12c-3.3 0-6-2.7-6-6v-3.8a1.8 1.8 0 1 1 3.6 0"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
