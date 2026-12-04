import { siteConfig } from '../config/siteConfig';

export default function SubdomainLinks() {
  return (
    <nav className="subdomain-links" aria-label="Other sites">
      <p className="subdomain-links-label">Sites</p>
      <ul>
        {siteConfig.subdomains.map((site) => (
          <li key={site.host}>
            <a href={site.href} target="_blank" rel="noopener noreferrer">
              <span className="subdomain-links-name">{site.label}</span>
              <span className="subdomain-links-host">{site.host}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
