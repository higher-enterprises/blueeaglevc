import VideoGallery from './VideoGallery';
import styles from './Perspectives.module.css';
export const metadata = { title: 'Perspectives | Jamal V. Ogans, Sr.' };
export default function PerspectivesPage() {
  return <div className={styles.page}><section className={styles.banner}><div className={styles.inner}><span className={styles.label}>Perspectives</span><h1>Pitches and Presentations</h1><div className={styles.rule}/></div></section><section className={styles.content} aria-label="Video portfolio"><VideoGallery /></section></div>;
}
