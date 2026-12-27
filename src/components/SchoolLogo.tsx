interface SchoolLogoProps {
  className?: string;
}

export function SchoolLogo({ className = 'w-9 h-9' }: SchoolLogoProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20 3L5 8.5V19.2C5 28.4 11.4 35.1 20 37.5C28.6 35.1 35 28.4 35 19.2V8.5L20 3Z"
        fill="#0A2E6E"
      />
      <path
        d="M20 6L8 10.4V19.1C8 26.6 13.1 32.1 20 34.2C26.9 32.1 32 26.6 32 19.1V10.4L20 6Z"
        fill="#1557B0"
      />
      <path
        d="M20 14.5C17.8 13.1 15.1 12.8 12.5 13.4V24.5C15.2 23.9 17.9 24.3 20 25.8C22.1 24.3 24.8 23.9 27.5 24.5V13.4C24.9 12.8 22.2 13.1 20 14.5Z"
        fill="#FFFFFF"
      />
      <path d="M20 14.5V25.8" stroke="#1557B0" strokeWidth="1.4" strokeLinecap="round" />
      <path
        d="M20 8.8L21.2 11.2L23.8 11.5L21.9 13.2L22.4 15.7L20 14.4L17.6 15.7L18.1 13.2L16.2 11.5L18.8 11.2L20 8.8Z"
        fill="#FACC15"
      />
    </svg>
  );
}
