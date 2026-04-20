function Svg({ children, className = "h-7 w-7" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      {children}
    </svg>
  );
}

export function ReactMark({ className }) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="12" r="1.8" fill="#61DAFB" />
      <ellipse cx="12" cy="12" rx="8" ry="3.3" stroke="#61DAFB" strokeWidth="1.5" />
      <ellipse cx="12" cy="12" rx="8" ry="3.3" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="8" ry="3.3" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(120 12 12)" />
    </Svg>
  );
}

export function TailwindMark({ className }) {
  return (
    <Svg className={className}>
      <path
        d="M7.5 9.5c1.2-1.8 2.5-2.5 4-2 1 .3 1.7 1.1 2.4 1.9.9 1 1.9 2 3.6 2 1.7 0 3-1 4-3-1.2 1.8-2.5 2.5-4 2-1-.3-1.7-1.1-2.4-1.9-.9-1-1.9-2-3.6-2-1.7 0-3 1-4 3Z"
        fill="#38BDF8"
      />
      <path
        d="M3 14.5c1.2-1.8 2.5-2.5 4-2 1 .3 1.7 1.1 2.4 1.9.9 1 1.9 2 3.6 2 1.7 0 3-1 4-3-1.2 1.8-2.5 2.5-4 2-1-.3-1.7-1.1-2.4-1.9-.9-1-1.9-2-3.6-2-1.7 0-3 1-4 3Z"
        fill="#38BDF8"
      />
    </Svg>
  );
}

export function ViteMark({ className }) {
  return (
    <Svg className={className}>
      <path d="M12 2 5.5 5.4l2.1 12.4L12 22l4.4-4.2 2.1-12.4L12 2Z" fill="#7C3AED" />
      <path d="M12 2v20l4.4-4.2 2.1-12.4L12 2Z" fill="#FBBF24" opacity="0.92" />
      <path d="M8.8 7.7h2l1.2 7h-2L8.8 7.7Zm4.4 0h2L14 14.7h-2l1.2-7Z" fill="#fff" />
    </Svg>
  );
}

export function SpringBootMark({ className }) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="12" r="9" fill="#6DB33F" />
      <path d="M8 13.2c1.7-2.5 4.3-4 8-4.5-1 2.6-2.7 4.8-5.3 6.6" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M10.1 9.1c.7-.9 1.7-1.6 3.2-2" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="15.6" cy="8.6" r="1" fill="#fff" />
    </Svg>
  );
}

export function SupabaseMark({ className }) {
  return (
    <Svg className={className}>
      <path d="M14.5 3a2 2 0 0 1 3.4 1.4v12.8a2 2 0 0 1-.4 1.2l-4 5a1.8 1.8 0 0 1-3.2-1.1V9.5c0-.4.1-.8.4-1.2l3.8-5.3Z" fill="#3ECF8E" />
      <path d="M10.7 8.7h6.8l-4 5.2h-3.2l.4-5.2Z" fill="#249361" />
    </Svg>
  );
}

export function RenderMark({ className }) {
  return (
    <Svg className={className}>
      <path d="M5 6h6a4 4 0 0 1 0 8H9v4H5V6Zm11 0h3v12h-3V6Z" fill="currentColor" />
      <circle cx="11" cy="10" r="2" fill="#fff" />
    </Svg>
  );
}

export function NetlifyMark({ className }) {
  return (
    <Svg className={className}>
      <path d="M7.2 4 4 7.2 8.4 11.6 4 16l3.2 3.2 4.4-4.4L16 19.2l3.2-3.2-4.4-4.4L19.2 7.2 16 4l-4.4 4.4L7.2 4Z" fill="#00C7B7" />
      <path d="M8.3 8.3h7.4v7.4H8.3V8.3Z" fill="#fff" />
    </Svg>
  );
}

export function VercelMark({ className }) {
  return (
    <Svg className={className}>
      <path d="M12 4 20 18H4L12 4Z" fill="currentColor" />
    </Svg>
  );
}

export function GitHubMark({ className }) {
  return (
    <Svg className={className}>
      <path
        d="M12 3.5c-4.7 0-8.5 3.8-8.5 8.5 0 3.8 2.5 7 5.9 8.1.4.1.6-.2.6-.4v-1.5c-2.4.5-2.9-1-2.9-1-.4-.9-.9-1.2-.9-1.2-.8-.5.1-.5.1-.5.9.1 1.4.9 1.4.9.8 1.4 2.1 1 2.6.8.1-.6.3-1 .6-1.3-1.9-.2-3.9-.9-3.9-4.2 0-.9.3-1.7.9-2.3-.1-.2-.4-1.1.1-2.2 0 0 .7-.2 2.4.9a8.1 8.1 0 0 1 4.4 0c1.6-1.1 2.4-.9 2.4-.9.5 1.1.2 2 .1 2.2.6.6.9 1.4.9 2.3 0 3.2-2 4-3.9 4.2.3.3.6.8.6 1.6v2.4c0 .2.2.5.6.4a8.5 8.5 0 0 0 5.9-8.1c0-4.7-3.8-8.5-8.5-8.5Z"
        fill="currentColor"
      />
    </Svg>
  );
}

export function WorkbenchMark({ className }) {
  return (
    <Svg className={className}>
      <rect x="3" y="4" width="18" height="16" rx="4" fill="#2563EB" />
      <path d="m6.8 8.2 2 7 2.1-5.1 2.1 5.1 2-7" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function PostgreSQLMark({ className }) {
  return (
    <Svg className={className}>
      <path d="M12 3.5c-3 0-5.2 2.2-5.2 5.7v4.7c0 1.7 1.4 3.1 3.1 3.1h.7v2.4c0 .6.5 1.1 1.1 1.1h.6c.6 0 1.1-.5 1.1-1.1v-2.7c2.6-.4 4.7-2.6 4.7-5.3V9.2c0-3.5-2.1-5.7-6.1-5.7Z" fill="#336791" />
      <path d="M9.3 9.6c1.3-1 3-.8 4.5.4m-4.2 2c1-.6 2.4-.5 3.5.3" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="9.2" cy="8.7" r="0.9" fill="#fff" />
    </Svg>
  );
}
