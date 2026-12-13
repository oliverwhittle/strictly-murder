
export default function Footer() {
  return (
    <footer className="site-footer">
      <img
        src="/images/Strictly Murder Logo.png"
        alt="Strictly Murder"
        className="footer-logo"
      />

      <p>Immersive Mystery Experiences</p>

      <small>
        © {new Date().getFullYear()} Strictly Murder.
        All rights reserved.
      </small>
    </footer>
  );
}
