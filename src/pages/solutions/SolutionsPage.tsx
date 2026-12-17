
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  CloudCog,
  MonitorSmartphone,
  Network,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import { Link } from 'react-router-dom';

import styles from './SolutionsPage.module.scss';

const solutionAreas = [
  {
    title: 'AI & Data',
    description:
      'Turn business data into meaningful insights and practical intelligence.',
    icon: BrainCircuit,
    items: [
      'Artificial Intelligence',
      'Data Strategy',
      'Data Analytics',
      'Data Governance',
      'Business Intelligence',
    ],
    linkText: 'Explore AI solutions',
    className: 'ai',
  },
  {
    title: 'Workplace & Devices',
    description:
      'Create connected, productive environments for modern teams.',
    icon: MonitorSmartphone,
    items: [
      'Workplace Technology',
      'End-user Computing',
      'Collaboration Systems',
      'Digital Signage',
      'Print Solutions',
    ],
    linkText: 'Explore workplace',
    className: 'workplace',
  },
  {
    title: 'Digital Platforms',
    description:
      'Build smarter business processes through connected digital systems.',
    icon: Workflow,
    items: [
      'Custom Application Development',
      'Enterprise Applications',
      'CRM & Business Systems',
      'System Integration',
      'POS Solutions',
    ],
    linkText: 'Explore digital platforms',
    className: 'digital',
  },
  {
    title: 'Security & Continuity',
    description:
      'Protect your infrastructure, minimize risks and keep operations running.',
    icon: ShieldCheck,
    items: [
      'Security Strategy',
      'Identity & Access Management',
      'Threat Detection',
      'Infrastructure Security',
      'Business Continuity',
    ],
    linkText: 'Explore security',
    className: 'security',
  },
  {
    title: 'Cloud & Infrastructure',
    description:
      'Design flexible IT environments that grow with your business.',
    icon: CloudCog,
    items: [
      'Public & Private Cloud',
      'Hybrid Infrastructure',
      'Multicloud Environments',
      'Network Architecture',
      'Infrastructure Modernization',
      'Platform Engineering',
    ],
    linkText: 'Explore cloud solutions',
    className: 'cloud',
  },
];

export function SolutionsPage() {
  return (
    <main className={styles.solutionsPage}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>
              <span />
              BUSINESS TECHNOLOGY / SOLUTIONS
            </span>

            <h1>
              Technology that
              <br />
              <span>moves business</span>
              <br />
              forward.
            </h1>

            <p>
              From intelligent systems to modern IT infrastructure,
              we bring together the technology, expertise and resources
              businesses need to move ahead.
            </p>

            <Link to="/contact" className={styles.heroButton}>
              Discuss your project
              <ArrowUpRight size={18} />
            </Link>

            <div className={styles.heroFootnote}>
              <span>Integrated technology solutions</span>
            </div>
          </div>

          {/* Original technical visual */}
          <div className={styles.heroVisual}>
            <div className={styles.visualGrid} />

            <div className={styles.visualOrb}>
              <div className={styles.orbRing} />
              <div className={styles.orbRingInner} />
              <div className={styles.orbCore}>
                <Network size={46} strokeWidth={1.2} />
              </div>
            </div>

            <div className={styles.visualLabel}>
              <span className={styles.labelDot} />
              CONNECTED TECHNOLOGY
            </div>

            <div className={`${styles.visualTag} ${styles.tagTop}`}>
              <span>IT</span>
              INFRASTRUCTURE
            </div>

            <div className={`${styles.visualTag} ${styles.tagBottom}`}>
              <span>AI</span>
              DIGITAL SYSTEMS
            </div>

            <span className={styles.visualNumber}>B / IT</span>
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className={styles.solutionsSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div>
              <span className={styles.sectionEyebrow}>
                WHAT WE BRING TO THE TABLE
              </span>

              <h2>
                Technology built
                <br />
                around your business.
              </h2>
            </div>

            <p>
              Explore our core technology areas. Each solution is
              designed to address real business challenges and
              create long-term value.
            </p>
          </div>

          <div className={styles.solutionsGrid}>
            {solutionAreas.map((area) => {
              const Icon = area.icon;

              return (
                <article
                  className={`${styles.solutionCard} ${styles[area.className]}`}
                >
                  <div className={styles.cardTop}>
                    <div className={styles.cardIcon}>
                      <Icon size={25} strokeWidth={1.6} />
                    </div>
                  </div>

                  <h3>{area.title}</h3>

                  <p className={styles.cardDescription}>
                    {area.description}
                  </p>

                  <ul className={styles.cardList}>
                    {area.items.map((item) => (
                      <li key={item}>
                        <span />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <Link to="/contact" className={styles.cardLink}>
                    {area.linkText}
                    <ArrowRight size={16} />
                  </Link>

                  <div className={styles.cardDecoration} />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className={styles.bottomCta}>
        <div className={styles.container}>
          <div className={styles.ctaInner}>
            <div className={styles.ctaContent}>
              <span className={styles.sectionEyebrow}>
                LET'S BUILD SOMETHING BETTER
              </span>

              <h2>
                Have a technology
                <br />
                challenge to solve?
              </h2>

              <p>
                Tell us where you want to go. We'll help identify
                the right technology and the best way to get there.
              </p>
            </div>

            <Link to="/contact" className={styles.ctaButton}>
              Talk to our team
              <ArrowUpRight size={19} />
            </Link>

            <span className={styles.ctaIndex}>BEST ITEM TECHNICAL/ 2026</span>
          </div>
        </div>
      </section>
    </main>
  );
}
