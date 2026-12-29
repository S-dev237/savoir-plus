export default function Logo() {
  return (
    <span className="logo" role="img" aria-label="Savoir+">
      <span aria-hidden="true">Savoir</span>
      <svg aria-hidden="true" width="36" height="28" viewBox="0 0 36 28">
        <rect y="10.5" width="17" height="8" fill="var(--orange)" />
        <rect x="17" y="10.5" width="19" height="8" fill="var(--orange-clair)" />
        <rect x="14.5" width="7" height="28" fill="var(--noir)" />
      </svg>
    </span>
  )
}
