export default function ScrollToTopButton() {
  return (
    <button
      className="button button--secondary to-top"
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      Наверх
    </button>
  );
}
