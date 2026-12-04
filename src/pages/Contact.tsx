import Chapter from '../components/Chapter';
import PageShell from '../components/PageShell';
import SubdomainLinks from '../components/SubdomainLinks';
import { siteConfig } from '../config/siteConfig';

export default function Contact() {
  return (
    <PageShell label="Contact">
      <Chapter
        eyebrow="Reach out"
        title="Contact"
        lead="Collaborations, IT projects, or a simple hello — join whorezone on Discord."
      >
        <div className="chapter-actions">
          <a
            className="cta"
            href={siteConfig.socials.discord}
            target="_blank"
            rel="noopener noreferrer"
          >
            Discord
          </a>
          <a
            className="cta-outline"
            href={siteConfig.socials.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            className="cta-outline"
            href={siteConfig.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
        <p className="meta contact-email">
          Prefer direct email? <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        </p>
        <div className="chapter-actions contact-pay-actions">
          <a
            className="cta-outline"
            href={siteConfig.payments.paypal}
            target="_blank"
            rel="noopener noreferrer"
          >
            PayPal
          </a>
          <a
            className="cta-outline"
            href={siteConfig.payments.venmo}
            target="_blank"
            rel="noopener noreferrer"
          >
            Venmo
          </a>
        </div>
        <p className="meta contact-pay-note">Send a tip or payment via PayPal or Venmo.</p>
        <SubdomainLinks />
      </Chapter>
    </PageShell>
  );
}
