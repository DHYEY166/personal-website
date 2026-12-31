import { useTheme } from '../styles/useTheme';
import { sectionStyle } from '../styles/theme';
import { accreditations, certifications, credlyProfileUrl } from '../data/certificationsData';
import ScrollReveal from '../components/ui/ScrollReveal';
import SectionHeader from '../components/ui/SectionHeader';

export default function CertificationsSection() {
  const { theme } = useTheme();

  const yearEntries = Object.entries(certifications)
    .sort(([a], [b]) => Number(b) - Number(a))
    .map(([year, certs]) => [
      year,
      // Newest first; year-only dates ("2026") parse to Jan 1 and sort last within a year.
      [...certs].sort((a, b) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0)),
    ]);

  // Industry credentials first (as listed on the resume), then course certificates by year.
  const groups = [...Object.entries(accreditations), ...yearEntries];

  return (
    <section id="certifications" aria-labelledby="certifications-title" style={sectionStyle}>
      <div style={{ borderTop: theme.border.default, paddingTop: 'clamp(40px, 6vw, 64px)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: 12 }}>
          <SectionHeader id="certifications-title" kicker="CREDENTIALS" title="Certifications & Accreditations" />
          <a
            href={credlyProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
            style={{ fontSize: 15, whiteSpace: 'nowrap' }}
          >
            All badges on Credly
          </a>
        </div>

        <ScrollReveal>
          <div style={{ borderTop: `2px solid ${theme.text.primary}` }}>
            {groups.map(([group, certs]) => (
              <div key={group} className="cert-group">
                <h3 style={{ fontSize: 22, color: theme.text.primary, paddingTop: 18 }}>{group}</h3>

                <ul style={{ listStyle: 'none' }}>
                  {certs.map((cert) => (
                    <li key={`${cert.title}-${cert.date}`} className="cert-row">
                      {cert.badgeImage ? (
                        <img
                          className="cert-badge"
                          src={cert.badgeImage}
                          alt={`${cert.title} badge`}
                          loading="lazy"
                          width="56"
                          height="56"
                        />
                      ) : (
                        // Keeps titles aligned with rows that have a badge.
                        <span className="cert-badge" aria-hidden="true" />
                      )}

                      <div style={{ minWidth: 0 }}>
                        <h4 style={{ fontFamily: theme.font.sans, fontSize: 17, fontWeight: 600, lineHeight: 1.4, marginBottom: 2 }}>
                          {cert.title}
                        </h4>
                        <p style={{ fontSize: 15, color: theme.text.secondary }}>
                          {cert.institution}
                        </p>
                        {(cert.date || cert.badge) && (
                          <p style={{ fontSize: 14, color: theme.text.muted }}>
                            {cert.date}
                            {cert.expires && ` | Expires: ${cert.expires}`}
                            {cert.badge && (
                              <>
                                {cert.date && <span aria-hidden="true"> · </span>}
                                {cert.badge}
                              </>
                            )}
                          </p>
                        )}
                      </div>

                      {cert.hasVerification && cert.verificationLink && (
                        <a
                          href={cert.verificationLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-link"
                          style={{ fontSize: 15, whiteSpace: 'nowrap' }}
                        >
                          Verify<span className="sr-only"> {cert.title} (opens in a new tab)</span>
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
