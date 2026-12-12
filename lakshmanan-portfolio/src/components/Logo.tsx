/* Personal "LI" monogram. Replace the path to change the mark. */
export default function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="#1a1a1a" aria-hidden="true">
      <path d="M0 0H72V184H256V256H0Z M112 0H184V144H112Z M216 0H256V40H216Z" />
    </svg>
  )
}
