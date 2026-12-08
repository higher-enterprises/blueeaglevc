import Link from 'next/link';
import styles from './VentureLab.module.css';
import showcase from './VentureShowcase.module.css';

export default function VentureLab(){return <section className={styles['venture-lab']} aria-label="Venture Lab">
  <div className={`${styles['venture-header']} wrap`}>
  <div className={styles['venture-feature']}>
    <div className={styles['venture-portrait']}><img src="/images/venture-portrait-detail.png" alt="Jamal V. Ogans" /></div>
    <div className={styles['venture-feature-copy']}>
      <span className="eyebrow">Venture Lab</span>
      <h2>Building redemptive ventures that create everlasting value.</h2>
      <p>Developing innovative businesses, products, and platforms at the intersection of technology, entrepreneurship, and purpose.</p>
      <div className={styles['venture-featured']}>
        <span className={styles['venture-featured-label']}>Featured Venture</span>
      <img className={styles['venture-cleave-logo']} src="/images/venture-cleave-logo.webp" alt="Cleave" />
        <Link className="button" href="/ventures/cleave">Explore Cleave <span>→</span></Link>
      </div>
    </div>
  </div>
  <div className={styles['venture-clouds']} aria-hidden="true" />
  </div>
  <div className={showcase.grid}>
    {[{slug:'collectagain',name:'Collect Again',description:'The collectibles marketplace for collectors, traders, and fans across generations.'},{slug:'tradebowl',name:'Tradebowl',pending:true,description:'A trading and competition platform for collectors, players, and fandom communities.'},{slug:'the-daddy-stores',name:'The Daddy Stores',description:'A retail destination for dads and the families they love.',href:'/ventures/the-daddy-stores'},{slug:'sibz',name:'Sibz',description:'Creating original characters, stories, brands, and worlds.',pending:true},{slug:'wee-workers',name:'Wee Workers',pending:true,description:'Tools, toys, and learning experiences that build skills and creativity.'},{slug:'beautiful-repair',name:'Beautiful Repair',pending:true,description:'Restoring people, homes, and communities through practical care.'},{slug:'handsy',name:'Handsy',pending:true,description:'Practical projects, instruction, and help for everyday hands-on work.'},{slug:'dumppass',name:'DumpPass',pending:true,description:'Simplifying municipal waste programs, resident dump passes, and community cleanups.'}].map(v => <article className={showcase.panel} key={v.slug}>
      <div className={showcase.art}>
        <img src={'/images/brand-logos/'+v.slug+'.webp'} alt={v.name} loading="lazy" />
      </div>
      <div className={showcase.copy}>
        <h3>{v.name}</h3>
        <p>{v.description}</p>
        <button type="button" disabled className={showcase.button}>Coming Soon</button>
      </div>

    </article>)}
  </div>
</section>;}
