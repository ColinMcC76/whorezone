import React from 'react';
import { NavLink } from 'react-router-dom';
import { siteConfig } from '../config/siteConfig';
import { isAiHostname } from '../lib/aiHost';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-closing">
      <div className="site-closing-inner">
        <p className="site-closing-label">Continue</p>
        <nav className="site-closing-routes" aria-label="Footer">
          {isAiHostname(window.location.hostname) ? (
            <a href="https://mcwhorezone.com/">Home</a>
          ) : (
            <NavLink to="/">Home</NavLink>
          )}
          <NavLink to="/blog">Blog</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/ai">AI</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/resume">Resume</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
        <div className="site-closing-meta">
          <div className="site-closing-socials">
            <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </div>
          <p className="site-closing-copy">
            © {year} {siteConfig.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
