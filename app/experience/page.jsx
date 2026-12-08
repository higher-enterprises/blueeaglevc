import styles from './Experience.module.css';
import ExperienceDetails from './ExperienceDetails';
export const metadata = { title: 'Experience | Jamal V. Ogans, Sr.' };
export default function Experience(){return <div className={styles.page}>
<section className={styles.banner}><div className={styles.bannerInner}><span className={styles.eyebrow}>Experience</span><h1>Professional Experience</h1><div className={styles.rule}/></div></section>
<div className={styles.detail}><aside className={styles.sidebar}><a className={styles.download} href="/documents/Jamal_Ogans_Resume.pdf" download><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 4h18l10 10v30H10z M28 4v10h10 M24 20v15 M18 29l6 6 6-6"/></svg><div><strong>Download Resume</strong><span>PDF document · 4 pages</span></div></a></aside><ExperienceDetails/></div></div>}
