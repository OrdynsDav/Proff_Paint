import type { IconProps } from "./types";

export default function Roller({ width = 21, height = 21 }: IconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 22 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M2.60011 0.5H15.2007C16.3606 0.5 17.3008 1.44025 17.3008 2.60011V4.70021C17.3008 5.86007 16.3606 6.80032 15.2007 6.80032H2.60011C1.44025 6.80032 0.5 5.86007 0.5 4.70021V2.60011C0.5 1.44025 1.44025 0.5 2.60011 0.5Z"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M8.89844 15.201V13.1009C8.89844 12.5439 9.1197 12.0097 9.51354 11.6159C9.90739 11.222 10.4416 11.0008 10.9985 11.0008H19.399C19.956 11.0008 20.4901 10.7795 20.884 10.3857C21.2778 9.99181 21.4991 9.45764 21.4991 8.90066V5.7505C21.4991 5.19351 21.2778 4.65934 20.884 4.2655C20.4901 3.87165 19.956 3.65039 19.399 3.65039H17.2989"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M7.85083 15.2012H9.95094C10.5309 15.2012 11.001 15.6713 11.001 16.2512V20.4514C11.001 21.0314 10.5309 21.5015 9.95094 21.5015H7.85083C7.27091 21.5015 6.80078 21.0314 6.80078 20.4514V16.2512C6.80078 15.6713 7.27091 15.2012 7.85083 15.2012Z"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </svg>
  );
}
