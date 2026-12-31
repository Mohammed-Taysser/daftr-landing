// The cover's background is the program's own icon, enlarged: a ledger leaf with faint rules and the
// gold margin line. A few things from the counter lie on it, in the cover's own colour.
export function HeroPaper() {
  return (
    <div className="hero-paper" aria-hidden="true">
      <svg className="lie pencil-lie" viewBox="0 0 60 420">
        <path d="M30 0 8 58h44z" opacity=".55" />
        <path d="M8 58h44v300H8z" />
        <path d="M23 58h14v300H23z" opacity=".5" />
        <path d="M8 366h44v28a22 22 0 0 1-44 0z" opacity=".7" />
      </svg>
      <svg className="lie books-lie" viewBox="0 0 300 150">
        <rect x="0" y="104" width="280" height="42" rx="8" />
        <rect x="26" y="56" width="236" height="42" rx="8" opacity=".7" />
        <rect x="6" y="8" width="210" height="42" rx="8" opacity=".85" />
      </svg>
      <svg className="lie square-lie" viewBox="0 0 300 300">
        <path fillRule="evenodd" d="M6 0a6 6 0 0 1 10-4l280 290a8 8 0 0 1-6 14H14a8 8 0 0 1-8-8zM60 130v116h112z" />
      </svg>
    </div>
  );
}
