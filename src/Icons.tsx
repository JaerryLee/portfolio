const paths = {
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
  verified: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM7 12l3.5 3.5 6.5-7',
  download: 'M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
  external: 'M5 19 19 5M6 5h13v13',
  right: 'M3 12h17m-7-7 7 7-7 7',
  left: 'M21 12H4m7 7-7-7 7-7',
  up: 'M12 21V3m-7 7 7-7 7 7',
  globe: 'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0M2 12h20M12 2a16 16 0 0 1 0 20 16 16 0 0 1 0-20Z',
  mail: 'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2M3 6l9 7 9-7',
  blog: 'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
  linkedin: 'M4 9v11M4 4v.3M10 20V9m0 5a5 5 0 0 1 10 0v6',
  github:
    'M9 21v-3.5c-4 1-4-2-5-2.5M15 21v-3a3.7 3.7 0 0 0-1-2.7c3.4-.4 6.8-1.7 6.8-7a5.3 5.3 0 0 0-1.5-3.4 5 5 0 0 0-.1-3.8c-1.5 0-3.2 1-4 1.6a13 13 0 0 0-6.4 0c-.8-.6-2.5-1.6-4-1.6a5 5 0 0 0-.1 3.8 5.3 5.3 0 0 0-1.5 3.4c0 5.3 3.4 6.6 6.8 7a3.7 3.7 0 0 0-1 2.7v3',
}

export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={name === 'linkedin' ? 3.5 : 1.9}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d={paths[name]} />
    </svg>
  )
}
