export default function Header({ birds, darkMode, onToggleTheme }) {
  return (
    <header>
      <nav>
        <ul>
          {birds.map((bird) => (
            <li key={bird.id}>
              <a href={`#${bird.id}`}>{bird.navLabel}</a>
            </li>
          ))}
          <li>
            <a href="#bird-quiz">Quiz</a>
          </li>
          <li>
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={onToggleTheme}
              aria-label="Przełącz motyw kolorystyczny"
            >
              {darkMode ? "Tryb jasny" : "Tryb ciemny"}
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}