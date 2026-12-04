import { useEffect, useState } from 'react';
import Chapter from '../components/Chapter';
import PageShell from '../components/PageShell';
import { siteConfig } from '../config/siteConfig';

export default function AiServices() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!copiedId) return;
    const timer = window.setTimeout(() => setCopiedId(null), 2000);
    return () => window.clearTimeout(timer);
  }, [copiedId]);

  const copyAddress = async (id: string, address: string) => {
    try {
      await navigator.clipboard.writeText(address);
      setCopiedId(id);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <PageShell label="AI">
      <Chapter
        id="ai-machines"
        eyebrow="Home network"
        title="AI machines"
        lead="Web UIs running on the VMs at home. Open one while you are on that network."
      >
        <div className="ai-service-list">
          {siteConfig.ai.services.map((service) => (
            <article key={service.id} className="card repo-card ai-service-card">
              <h3 className="card-title">
                <a href={service.url} target="_blank" rel="noopener noreferrer">
                  {service.name}
                </a>
              </h3>
              <p className="card-content">{service.description}</p>
              <p className="meta repo-card-meta">{service.address}</p>
              <div className="repo-card-actions">
                <a className="cta" href={service.url} target="_blank" rel="noopener noreferrer">
                  Open UI
                </a>
                <button
                  type="button"
                  className="cta-outline"
                  aria-live="polite"
                  onClick={() => copyAddress(service.id, service.address)}
                >
                  {copiedId === service.id ? 'Copied' : 'Copy address'}
                </button>
              </div>
            </article>
          ))}
        </div>
      </Chapter>
    </PageShell>
  );
}
