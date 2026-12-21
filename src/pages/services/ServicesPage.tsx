
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Database,
  ShieldCheck,
  Cloud,
  Settings2,
  MonitorCog,
  RefreshCw,
  Network,
  Server,
  Laptop,
  PackageCheck,
} from 'lucide-react';

import { Link } from 'react-router-dom';

import styles from './ServicesPage.module.scss';

const services = [
  {
    title: 'Procurement & Catalog Solutions',
    description:
      'Streamlined purchasing workflows, digital product catalogs, and automated ordering across your business systems.',
    icon: BriefcaseBusiness,
  },
  {
    title: 'IT Consulting & Strategy',
    description:
      'Technical assessments, infrastructure planning, and practical guidance to help your business make smarter IT decisions.',
    icon: Database,
  },
  {
    title: 'Technical Staffing',
    description:
      'Access experienced IT professionals and engineering specialists for projects, temporary assignments, and ongoing support.',
    icon: Network,
  },
  {
    title: 'Application Development',
    description:
      'Custom software, system integrations, and application upgrades designed around your operational requirements.',
    icon: Code2,
  },
  {
    title: 'IT Asset Management',
    description:
      'Track, optimize, and manage your technology inventory, software licenses, and equipment lifecycle.',
    icon: Laptop,
  },
  {
    title: 'IT Asset Recovery',
    description:
      'Responsible equipment retirement, secure data removal, and technology resale or recycling.',
    icon: PackageCheck,
  },
  {
    title: 'Managed Security',
    description:
      'Continuous threat monitoring, endpoint protection, vulnerability assessments, and incident management.',
    icon: ShieldCheck,
  },
  {
    title: 'Managed Business Applications',
    description:
      'Administration, maintenance, and optimization of Microsoft 365, Salesforce, ServiceNow, and other business platforms.',
    icon: MonitorCog,
  },
  {
    title: 'Managed Cloud & Infrastructure',
    description:
      'Reliable cloud and on-premise environments with proactive maintenance, monitoring, and performance optimization.',
    icon: Cloud,
  },
  {
    title: 'Configuration & Deployment',
    description:
      'Device preparation, asset labeling, system configuration, and coordinated technology rollouts.',
    icon: Settings2,
  },
  {
    title: 'Data Center Services',
    description:
      'Colocation, rack space, connectivity, and infrastructure support in professional data center facilities.',
    icon: Server,
  },
  {
    title: 'Warranty & Renewals',
    description:
      'Centralized warranty administration, contract renewals, service entitlement tracking, and lifecycle planning.',
    icon: RefreshCw,
  },
];

export function ServicesPage() {
  return (
    <main className={styles.servicesPage}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>
              <span className={styles.eyebrowLine} />
              WHAT WE DO
            </span>

            <h1>
              Technology services
              <br />
              <span>built around your business.</span>
            </h1>

            <p className={styles.heroDescription}>
              From IT procurement and software development to
              infrastructure management and security, we help
              organizations build, manage, and improve their
              technology environments.
            </p>

            <Link to="/contact" className={styles.heroButton}>
              Discuss your project
              <ArrowUpRight size={19} />
            </Link>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.visualTop}>
              <span>BIT / SERVICES</span>
            </div>

            <div className={styles.visualGraphic}>
              <div className={styles.visualCircle}>
                <div className={styles.circleInner}>
                  <BriefcaseBusiness size={48} strokeWidth={1.2} />
                </div>
              </div>

              <div className={styles.visualOrbit} />
              <div className={styles.visualOrbitSecond} />

              <span className={styles.visualDot} />
            </div>

            <div className={styles.visualBottom}>
              <div>
                <span className={styles.visualCaption}>
                  TECHNOLOGY PARTNER
                </span>
                <strong>One partner. Multiple capabilities.</strong>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.heroBottomLine}>
          <div className={styles.container}>
            <span>PLAN</span>
            <span>IMPLEMENT</span>
            <span>MANAGE</span>
            <span>OPTIMIZE</span>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className={styles.catalog}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <div>
              <span className={styles.sectionLabel}>
                OUR CAPABILITIES
              </span>

              <h2>
                IT services for every
                <br />
                stage of your business.
              </h2>
            </div>

            <p className={styles.sectionDescription}>
              Practical technology expertise, flexible support,
              and solutions designed to work together.
            </p>
          </div>

          <div className={styles.servicesGrid}>
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  className={styles.serviceCard}
                >
                  <div className={styles.cardTop}>

                    <div className={styles.cardIcon}>
                      <Icon size={23} strokeWidth={1.6} />
                    </div>
                  </div>

                  <div className={styles.cardContent}>
                    <h3>{service.title}</h3>

                    <p>{service.description}</p>
                  </div>

                  <Link
                    to="/contact"
                    className={styles.cardLink}
                  >
                    Discuss this service
                    <ArrowUpRight size={17} />
                  </Link>

                  <span className={styles.cardAccent} />
                </article>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <div className={styles.bottomCta}>
            <div className={styles.ctaIcon}>
              <BriefcaseBusiness size={27} />
            </div>

            <div className={styles.ctaContent}>
              <span>LET'S WORK TOGETHER</span>

              <h2>
                Have a technology challenge?
              </h2>

              <p>
                Tell us what your business needs. We'll help
                you find the right technical approach.
              </p>
            </div>

            <Link to="/contact" className={styles.ctaButton}>
              Contact our team
              <ArrowUpRight size={19} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
