/**
 * App Shell — Unsere Geschichte
 * Leere Sektions-Shell für P0. Wird in P4 mit echten Sektionen gefüllt.
 */

function App() {
  return (
    <div className="min-h-screen bg-blush-bg">
      {/* Hero Placeholder */}
      <header className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6">
        <h1 className="text-4xl md:text-6xl font-bold text-text-ink font-[var(--font-display)] tracking-tight">
          Unsere Geschichte
        </h1>
        <p className="mt-4 text-lg text-text-body max-w-md">
          Eine Liebesgeschichte in Episoden — bald hier.
        </p>
        <div className="mt-8 w-24 h-1 rounded-full bg-pink-500" />
      </header>

      {/* Section Slots — P4+ */}
      <main className="max-w-4xl mx-auto px-6 py-12 space-y-16">
        {/* Reise (Timeline) */}
        {/* Loveflix (Episodes) */}
        {/* Ja-Moment */}
        {/* Momente (Gallery) */}
        {/* Brief */}
        {/* Fortsetzung (Future Dreams) */}
      </main>

      <footer className="text-center py-8 text-text-muted text-sm">
        <p>Mit Liebe gebaut 💕</p>
      </footer>
    </div>
  )
}

export default App
