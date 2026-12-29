import styles from './visuals.module.css';

/** Schematic drawings of each system. Domains and names are fictional. */

export function TenantVisual() {
  return (
    <div className={styles.tenants}>
      {[
        ['natacion.example', '#0E7FC0'],
        ['atletismo.example', '#D9480F'],
        ['ciclismo.example', '#2B8A3E'],
      ].map(([domain, color]) => (
        <div key={domain} className={styles.browser}>
          <span className={styles.url}>{domain}</span>
          <span className={styles.site} style={{ background: color }}>
            <i /><b /><b />
          </span>
        </div>
      ))}
    </div>
  );
}

export function CredentialVisual() {
  return (
    <div className={styles.editor}>
      <div className={styles.photo}>
        <svg viewBox="0 0 60 70"><circle cx="30" cy="24" r="13" /><path d="M6 70 a24 26 0 0 1 48 0Z" /></svg>
      </div>
      <div className={styles.line} />
      <div className={`${styles.line} ${styles.selected}`}><i /><i /><i /><i /></div>
      <div className={styles.code}>
        {Array.from({ length: 18 }, (_, i) => <span key={i} style={{ width: 2 + ((i * 7) % 5) }} />)}
      </div>
    </div>
  );
}

export function AtomicVisual() {
  return (
    <div className={styles.atomic}>
      <div className={styles.atoms}><span className={styles.dot} /><span className={styles.bar} /><span className={styles.pill} /></div>
      <svg viewBox="0 0 24 40" className={styles.arrow}><path d="M12 2 V36 M4 28 L12 37 L20 28" /></svg>
      <div className={styles.molecule}><span className={styles.dot} /><span className={styles.bar} /><span className={styles.pill} /></div>
    </div>
  );
}
