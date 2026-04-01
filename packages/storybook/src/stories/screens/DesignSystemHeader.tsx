import styles from './DesignSystemHeader.module.css';

interface DesignSystemHeaderProps {
  section?: string;
  title?: string;
  lastUpdate?: string;
  status?: string;
}

export function DesignSystemHeader({
  section = 'Composants partagés',
  title = 'Buttons',
  lastUpdate = '03/25',
  status = 'À jour',
}: DesignSystemHeaderProps) {
  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <header className={styles.header}>
          <div className={styles.logoAndSection}>
            <span className={styles.brand} aria-label="Design System RR">
              RR
            </span>
            <span className={styles.section}>{section}</span>
          </div>
        </header>

        <div className={styles.headingRow}>
          <h1 className={styles.title}>{title}</h1>
          <div className={styles.meta}>
            <span className={styles.lastUpdate}>Dernière mise à jour : {lastUpdate}</span>
            <div className={styles.statusGroup}>
              <span className={styles.statusLabel}>Statut :</span>
              <div className={styles.statusBadge} role="status" aria-label={`Statut : ${status}`}>
                <svg
                  className={styles.statusIcon}
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span className={styles.statusText}>{status}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
