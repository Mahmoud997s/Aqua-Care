import type { SVGProps } from "react";

const icons: Record<string, string> = {
  menu: "M4 6h16M4 12h16M4 18h16",
  close: "M6 6l12 12M18 6 6 18",
  flask: "M9 3h6m-5 0v6l-5.5 9.2A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.8L14 9V3M8 15h8",
  chart: "M4 19V5m0 14h17M8 15l3-4 3 2 5-7",
  bird: "M16 7a3 3 0 0 1 3 3c0 2-2 3-4 3h-2l-3 5H7l2-5H6a3 3 0 0 1 0-6h10Zm0 0 2-3m-7 3V4m8 5h2",
  shield: "M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Zm-3-11 2 2 4-4",
  sprout: "M12 22v-9m0 2c-6 0-9-3-9-8 5 0 9 2 9 8Zm0-4c0-5 3-8 9-8 0 5-3 8-9 8Z",
  factory: "M3 21V8l6 3V8l6 3V4h6v17H3Zm12-13h2m-2 4h2m-2 4h2M6 16v2m4-2v2m4-2v2",
  check: "m5 12 4 4L19 6",
  phone: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3.1a2 2 0 0 1-.6 1.7L7.7 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 1.7-.6l3.1.5a2 2 0 0 1 1.7 2.5Z",
  pin: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  mail: "M4 5h16v14H4zM4 7l8 6 8-6",
  copy: "M8 8V4h12v12h-4M4 8h12v12H4z",
  water: "M12 3s7 7 7 12a7 7 0 0 1-14 0c0-5 7-12 7-12Zm-3 13a3 3 0 0 0 3 3",
  drop: "M12 2.5S5 10 5 15a7 7 0 0 0 14 0c0-5-7-12.5-7-12.5Z",
};

type IconProps = SVGProps<SVGSVGElement> & { name: string };

export function Icon({ name, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d={icons[name] ?? icons.water} />
    </svg>
  );
}
