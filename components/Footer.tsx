export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="ft-logo">LONDON FAMILY SOLUTIONS LLC</div>
      <div className="ft-owner">Owner: Van London — Punta Gorda, FL</div>
      <div className="ft-svcs">
        Lawn Care &amp; Yard Services &bull; Handyman &amp; Home Maintenance
        &bull; Exterior Cleaning &amp; Property Services
      </div>
      <a
        href="https://hgediscord.com"
        target="_blank"
        rel="noopener noreferrer"
        className="ft-sponsor"
      >
        ⭐ Sponsored by HGE Discord
      </a>
      <div className="ft-copy">
        &copy; {currentYear} London Family Solutions LLC — Punta Gorda, FL.
        All rights reserved.
      </div>
    </footer>
  );
}
