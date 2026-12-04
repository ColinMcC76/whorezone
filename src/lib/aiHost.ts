import { siteConfig } from '../config/siteConfig';

export function isAiHostname(hostname: string) {
  const host = hostname.trim().toLowerCase().replace(/\.$/, '');
  return siteConfig.ai.hosts.some((name) => name === host);
}
