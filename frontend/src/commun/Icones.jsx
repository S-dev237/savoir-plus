const TRACES = {
  accueil: <path d="M4 11 12 4l8 7v9h-5.5v-6h-5v6H4Z" />,
  catalogue: <path d="M3 7h7M13 7h8M3 17h11M17 17h4M10 4v6M14 14v6" />,
  retour: <path d="M20 12H5M11 5.5 4.5 12l6.5 6.5" />,
  compte: (
    <>
      <circle cx="12" cy="8.5" r="4" />
      <path d="M4.5 20c0-4 3-6 7.5-6s7.5 2 7.5 6" />
    </>
  ),
}

export default function Icone({ nom, taille = 24 }) {
  return (
    <svg
      aria-hidden="true"
      className="icone"
      width={taille}
      height={taille}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinejoin="round"
      strokeLinecap="square"
    >
      {TRACES[nom]}
    </svg>
  )
}
