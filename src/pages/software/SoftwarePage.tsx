
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Database,
  ShieldCheck,
  Cloud,
  Palette,
  MonitorCog,
  RefreshCw,
  CheckCircle2,
  Laptop,
  Layers3,
  KeyRound,
} from 'lucide-react';

import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../../shared/breadcrumbs/Breadcrumbs';
import styles from './SoftwarePage.module.scss';

const categories = [
  {
    title: 'Productivity & Collaboration',
    description:
      'Business productivity, communication, and collaboration platforms that help teams work efficiently and stay connected.',
    icon: BriefcaseBusiness,
  },
  {
    title: 'Creative & Design Software',
    description:
      'Professional applications for graphic design, video editing, digital content creation, and visual production.',
    icon: Palette,
  },
  {
    title: 'Cybersecurity',
    description:
      'Endpoint protection, threat detection, and advanced security platforms designed to protect business environments.',
    icon: ShieldCheck,
  },
  {
    title: 'Backup & Data Recovery',
    description:
      'Data protection, backup management, and disaster recovery solutions for business-critical information.',
    icon: Database,
  },
  {
    title: 'Cloud & Virtualization',
    description:
      'Cloud platforms, virtualization technologies, and software solutions for flexible IT infrastructure.',
    icon: Cloud,
  },
  {
    title: 'Server & Database Licensing',
    description:
      'Enterprise operating systems, database platforms, and volume licensing for business IT environments.',
    icon: MonitorCog,
  },
];

const softwareFamilies = [
  'Microsoft 365 / Microsoft 365 Apps for Business / E3 / E5',
  'Adobe Creative Cloud for Teams & Enterprise',
  'CrowdStrike Falcon EDR / XDR',
  'Veeam Data Platform, Backup & Replication',
  'VMware vSphere / Workstation Pro',
  'Microsoft Windows Server / SQL Server licensing',
];

const softwareServices = [
  {
    icon: KeyRound,
    title: 'Software Licensing',
    description:
      'Identify licensing options that align with your business requirements, users, and software environment.',
  },
  {
    icon: RefreshCw,
    title: 'Subscriptions & Renewals',
    description:
      'Coordinate subscription renewals, licensing requirements, and ongoing software procurement.',
  },
  {
    icon: CheckCircle2,
    title: 'Software Sourcing',
    description:
      'Access software solutions from leading vendors through established IT distribution channels.',
  },
];

export function SoftwarePage() {
  return (
    <main className={styles.softwarePage}>
<Breadcrumbs
  items={[
    { label: 'Software' },
  ]}
/>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.container}>

          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>
              <span className={styles.eyebrowLine} />
              SOFTWARE & SUBSCRIPTIONS
            </span>

            <h1>
              Software solutions
              <br />
              <span>that power your business.</span>
            </h1>

            <p className={styles.heroDescription}>
              From enterprise licensing and cloud subscriptions to
              cybersecurity and business applications, we source
              software solutions that support your organization's
              technology needs.
            </p>

            <Link to="/contact" className={styles.heroButton}>
              Request a software quote
              <ArrowUpRight size={19} />
            </Link>
          </div>

          {/* HERO VISUAL */}
          <div className={styles.heroVisual}>
            <div className={styles.visualTop}>
              <span>BIT / SOFTWARE</span>
            </div>

            <div className={styles.visualGraphic}>
              <div className={styles.visualCircle}>
                <div className={styles.circleInner}>
                  <Code2 size={49} strokeWidth={1.3} />
                </div>
              </div>

              <div className={styles.visualOrbit} />
              <div className={styles.visualOrbitSecond} />

              <div className={styles.visualSatellite}>
                <Layers3 size={19} />
              </div>

              <span className={styles.visualDot} />
            </div>

            <div className={styles.visualBottom}>
              <div>
                <span className={styles.visualCaption}>
                  BUSINESS SOFTWARE
                </span>
                <strong>Licensing. Security. Productivity.</strong>
              </div>

              <span className={styles.visualIndex}>BIT</span>
            </div>
          </div>
        </div>

        {/* HERO BOTTOM LINE */}
        <div className={styles.heroBottomLine}>
          <div className={styles.container}>
            <span>DISCOVER</span>
            <span>SELECT</span>
            <span>LICENSE</span>
            <span>MANAGE</span>
          </div>
        </div>
      </section>

      {/* SOFTWARE CATEGORIES */}
      <section className={styles.catalog}>
        <div className={styles.container}>

          <div className={styles.sectionHeader}>
            <div>
              <span className={styles.sectionLabel}>
                OUR SOFTWARE PORTFOLIO
              </span>

              <h2>
                Software for every
                <br />
                business requirement.
              </h2>
            </div>

            <p className={styles.sectionDescription}>
              Explore business software, enterprise applications,
              security platforms, and licensing solutions sourced
              through our IT distribution network.
            </p>
          </div>

          <div className={styles.categoriesGrid}>
            {categories.map((category, index) => {
              const Icon = category.icon;

              return (
                <article
                  className={styles.categoryCard}
                  key={category.title}
                >
                  <div className={styles.cardTop}>
                    <div className={styles.cardIcon}>
                      <Icon size={23} strokeWidth={1.6} />
                    </div>
                  </div>

                  <div className={styles.cardContent}>
                    <h3>{category.title}</h3>
                    <p>{category.description}</p>
                  </div>

                  <Link
                    to="/contact"
                    className={styles.cardLink}
                  >
                    Explore this category
                    <ArrowUpRight size={17} />
                  </Link>

                  <span className={styles.cardAccent} />
                </article>
              );
            })}
          </div>

          {/* SOFTWARE FAMILIES */}
          <section className={styles.familiesSection}>
            <div className={styles.familiesHeader}>
              <div>
                <span className={styles.sectionLabel}>
                  LEADING TECHNOLOGY VENDORS
                </span>

                <h2>
                  Software brands & product families.
                </h2>

                <p>
                  We source solutions from established software
                  vendors to support different business and
                  enterprise requirements.
                </p>
              </div>

              <div className={styles.familiesIcon}>
                <Laptop size={30} strokeWidth={1.4} />
              </div>
            </div>

            <div className={styles.familiesGrid}>
              {softwareFamilies.map((family, index) => (
                <div
                  className={styles.familyItem}
                  key={family}
                >
                  <span className={styles.familyArrow}>›</span>
                  <p>{family}</p>
                </div>
              ))}
            </div>

            <div className={styles.familiesNote}>
              <span>
                Don't see what you need?
              </span>

              <Link to="/contact">
                Ask a BIT engineer
                <ArrowUpRight size={15} />
              </Link>

              <span>
                We source through major IT distributor catalogs.
              </span>
            </div>
          </section>

          {/* SOFTWARE SUPPORT */}
          <section className={styles.supportSection}>
            <div className={styles.sectionHeader}>
              <div>
                <span className={styles.sectionLabel}>
                  HOW WE SUPPORT YOUR BUSINESS
                </span>

                <h2>
                  More than software sourcing.
                </h2>
              </div>

              <p className={styles.sectionDescription}>
                Practical assistance with software procurement,
                licensing, and subscription management.
              </p>
            </div>

            <div className={styles.supportGrid}>
              {softwareServices.map((service) => {
                const Icon = service.icon;

                return (
                  <article
                    className={styles.supportCard}
                    key={service.title}
                  >
                    <div className={styles.supportIcon}>
                      <Icon size={22} strokeWidth={1.6} />
                    </div>

                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </article>
                );
              })}
            </div>
          </section>

          {/* BOTTOM CTA */}
          <div className={styles.bottomCta}>
            <div className={styles.ctaIcon}>
              <BriefcaseBusiness size={27} />
            </div>

            <div className={styles.ctaContent}>
              <span>LET'S WORK TOGETHER</span>

              <h2>
                Looking for the right software?
              </h2>

              <p>
                Tell us what your business needs. We'll help
                you identify software, licensing, and sourcing
                options for your organization.
              </p>
            </div>

            <Link to="/contact" className={styles.ctaButton}>
              Request a Quote
              <ArrowUpRight size={19} />
            </Link>
          </div>

        </div>
      </section>
    </main>
  );
}
