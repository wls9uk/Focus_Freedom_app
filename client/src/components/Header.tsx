export default function Header() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric', 
    month: 'long',
    day: 'numeric'
  });

  return (
    <header className="text-center py-6 mb-6" data-testid="header-main">
      <h1 className="text-3xl font-bold mb-2" data-testid="text-title">
        Signal vs. Noise
      </h1>
      <p className="text-muted-foreground text-lg" data-testid="text-date">
        {today}
      </p>
    </header>
  );
}