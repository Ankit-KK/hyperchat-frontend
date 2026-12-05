import { ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import { demos } from '@/demos/registry';
import { assetPath, basePath } from '@/lib/paths';
import styles from './workshop.module.css';

const activeSlug = 'creator-edition' satisfies keyof typeof demos;
const active = demos[activeSlug];
const demoPath = `${basePath}/demos/${activeSlug}/`;

export default function Demos() {
  return (
    <main className={styles.workshop}>
      <header className={styles.header}>
        <span className={styles.brand}>HyperChat</span>
        <span>Design workshop</span>
      </header>
      <section className={styles.feature} aria-labelledby="workshop-title">
        <div className={styles.copy}>
          <h1 id="workshop-title">{active.title}</h1>
          <p>A donation page for live streams. Review the message and HyperSound flows, then try a simulated checkout.</p>
          <div className={styles.actions}>
            <a className={styles.primary} href={demoPath}>
              Open design <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a className={styles.secondary} href={`${demoPath}preview/`}>
              <SlidersHorizontal size={16} aria-hidden="true" /> Customize
            </a>
          </div>
        </div>
        <img
          className={styles.image}
          src={assetPath('/assets/studio.webp')}
          alt=""
          fetchPriority="high"
        />
      </section>
    </main>
  );
}
