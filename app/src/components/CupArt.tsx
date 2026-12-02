export function CupArt() {
  return (
    <div className="cup-art" aria-hidden="true">
      <svg className="steam" viewBox="0 0 90 100" fill="currentColor">
        <path d="M34 99C42 77 27 57 17 43C6 28 5 20 10 13C-1 23 4 38 13 51C25 69 36 81 34 99Z" />
        <path d="M43 84C53 73 55 59 51 45C47 31 50 22 61 20C73 18 81 26 77 35C74 42 64 42 62 35C60 31 62 28 66 27C58 26 55 34 59 40C64 49 78 47 83 37C90 23 78 10 64 12C43 13 39 29 44 47C49 64 48 73 43 84Z" />
        <path
          d="M32 32C23 20 25 14 30 7C33 2 33-1 32-4C43 4 39 12 35 18C32 23 30 26 32 32Z"
          transform="translate(0 4)"
        />
      </svg>
      <div className="cup" />
      <div className="saucer" />
    </div>
  )
}
