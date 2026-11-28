export default function Home() {
  return (
    <main className="page">
      <section className="login" aria-labelledby="login-heading">
        <p className="brand">VEYRO</p>
        <h1 id="login-heading">Log ind</h1>
        <label htmlFor="email">E-mail</label>
        <input id="email" type="email" autoComplete="email" />
        <label htmlFor="password">Adgangskode</label>
        <input id="password" type="password" autoComplete="current-password" />
        <button type="button" disabled aria-describedby="login-status">
          Log ind
        </button>
        <p className="status" id="login-status">
          Login er ikke tilsluttet endnu.
        </p>
      </section>
    </main>
  );
}
