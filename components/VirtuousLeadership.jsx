import Link from 'next/link';
import styles from './VirtuousLeadership.module.css';

export default function VirtuousLeadership({ showLink = true }) {
  return (
    <section className={styles.section} aria-labelledby="leadership-title">
      <div className={`wrap ${styles.layout}`}>
        <div className={styles.copy}>
          <span className="eyebrow">Virtuous Leadership</span>
          <h2 id="leadership-title">Fitness,<br />Fellowship,<br />and Faith.</h2>
          <p>Since 2022 I have been a proud member of a global leadership development group called F3 where I am affectionately known to others as “Blue Eagle.” Our purpose is to plant, grow, and serve small workout groups for men, for the invigoration of male community leadership.</p>
          {showLink && <Link className={`contact ${styles.explore}`} href="/community">Explore Virtuous Leadership</Link>}
        </div>
        <img className={styles.art} src="/images/leadership/qsource-polaroids.webp" alt="QSource leadership manual alongside a stack of grayscale F3 Polaroids" />
      </div>
    </section>
  );
}
