// The tbdh wordmark. Its d is the same shape as the favicon in app/icon.svg.
function Wordmark(props: React.ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 6 63 20"
      fill="currentColor"
      role="img"
      aria-label="tbdh"
      {...props}
    >
      <g fillRule="evenodd">
        <path d="M2 8a2 2 0 0 1 4 0V11h3v4H6V26H2V15H0v-4h2Z" />
        <path
          transform="translate(12)"
          d="M0 8a2 2 0 0 1 4 0v3.867A7.5 7.5 0 1 1 4 25.133V26H0ZM7.5 15a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7Z"
        />
        <path
          transform="translate(29)"
          d="M11 8a2 2 0 0 1 4 0V26h-4v-0.867A7.5 7.5 0 1 1 11 11.867ZM7.5 15a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7Z"
        />
        <path
          transform="translate(48)"
          d="M0 8a2 2 0 0 1 4 0V11.867A7.5 7.5 0 0 1 15 18.5V26h-4v-7.5a3.5 3.5 0 0 0-7 0V26H0Z"
        />
      </g>
    </svg>
  )
}

export function Logo() {
  return (
    <span className="flex items-baseline gap-1.5 px-1">
      <Wordmark className="h-4 w-auto" />
      <span className="hidden text-muted-foreground sm:inline">design</span>
    </span>
  )
}
