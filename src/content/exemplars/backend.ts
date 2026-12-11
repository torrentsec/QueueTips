/**
 * Example CVs for backend software engineers: the mid-level and senior versions.
 *
 * Each CV is fictional but realistic: a Korean candidate writing for an English-speaking
 * employer, with numbers in nearly every bullet and no Korean-only conventions (photo, age, family).
 * The graduate and junior versions live in graduate.ts and junior.ts and are merged in
 * index.ts. test/exemplars.check.ts lints every bullet here, so keep it at zero flags.
 */
import type { RoleExemplars } from '../../types';

export const backendExemplars: RoleExemplars = {
  mid: {
    profile: {
      fullName: 'Gil-dong (Daniel) Hong',
      headline: 'Software Engineer | Java, Spring Boot and AWS',
      email: 'gildong.hong@example.com',
      phone: '+44 7700 900 452',
      location: 'London, UK',
      linkedin: 'linkedin.com/in/gildonghong-eng',
      github: 'github.com/gildonghong',
      rightToWork: 'Full right to work in the UK (Skilled Worker visa until 2028)',
      summary:
        'Back-end engineer with nearly nine years in payments and e-commerce, building Java and Spring Boot services that process over 30 million transactions a month. Reduced p95 API latency from 480ms to 190ms and cut cloud spend by c. £110k a year. Comfortable with AWS, Kafka and on-call ownership. Seeking a software engineering role in a UK product team.',
    },
    experience: [
      {
        id: 'x1', title: 'Software Engineer', officialTitle: 'Assistant Manager', employer: 'Naver Financial',
        employerNote: 'Fintech arm of Naver, South Korea\'s largest web platform, running Naver Pay with over 30 million users',
        location: 'Seongnam, South Korea', start: 'Mar 2022', end: 'Present', current: true,
        scope: 'Payments platform team of 12 engineers; owns the settlement service',
        bullets: [
          'Cut p95 API latency on the payment authorisation service from 480ms to 190ms using Redis caching and query tuning',
          'Designed event-driven settlement pipelines on Kafka, processing 30 million transactions a month with no data loss',
          'Move 14 services from virtual machines to Kubernetes on AWS, reducing infrastructure cost by c. £110k a year',
          'Led incident response on a rotation of 6 engineers, reducing mean time to recovery from 55 to 20 minutes',
          'Raised unit and integration test coverage on core services from 48% to 82%',
        ],
      },
      {
        id: 'x2', title: 'Back-end Developer', officialTitle: 'Assistant Manager', employer: 'Coupang',
        employerNote: 'Leading South Korean e-commerce company, listed on the NYSE, with over 14 million active customers',
        location: 'Seoul, South Korea', start: 'Feb 2020', end: 'Feb 2022',
        bullets: [
          'Built order management APIs in Java and Spring Boot handling 4,000 requests per second at peak',
          'Migrated an Oracle database of 2TB to PostgreSQL with under 10 minutes of downtime',
          'Introduced distributed tracing with OpenTelemetry, shortening root-cause analysis by 40%',
          'Automated deployments with Jenkins and Terraform, cutting release time from 3 hours to 25 minutes',
        ],
      },
      {
        id: 'x3', title: 'Junior Software Engineer', officialTitle: 'Staff', employer: 'Samsung SDS',
        employerNote: 'IT services arm of the Samsung Group, delivering enterprise software to large corporate clients',
        location: 'Seoul, South Korea', start: 'Jan 2018', end: 'Jan 2020',
        bullets: [
          'Developed REST APIs in Java for a logistics platform used by 300 warehouse staff',
          'Optimised batch jobs in SQL, reducing nightly processing from 6 hours to 90 minutes',
          'Wrote integration tests in JUnit, lifting coverage from 20% to 65%',
        ],
      },
    ],
    education: [
      {
        id: 'e1', qualification: 'BSc Computer Science and Engineering', institution: 'Seoul National University', location: 'Seoul, South Korea',
        start: 'Mar 2012', end: 'Feb 2018', details: 'Studies interrupted by mandatory military service (Mar 2014–Dec 2015). GPA 3.8/4.3',
      },
    ],
    skills: ['Java 17', 'Spring Boot', 'PostgreSQL', 'Redis', 'Apache Kafka', 'AWS (EC2, RDS, EKS)', 'Kubernetes and Docker', 'Terraform', 'Distributed systems design', 'OpenTelemetry and Grafana', 'REST and gRPC', 'CI/CD (Jenkins, GitHub Actions)'],
    extras: {
      languages: 'Korean (native)',
      certifications: 'AWS Certified Solutions Architect - Associate (2023)',
      interests: '',
      references: 'Available on request',
    },
  },
  senior: {
    profile: {
      fullName: 'Cheol-soo Kim',
      headline: 'Senior Software Engineer | Distributed Systems, Go and Cloud Platforms',
      email: 'cheolsoo.kim@example.com',
      phone: '+44 7700 900 618',
      location: 'Edinburgh, UK',
      linkedin: 'linkedin.com/in/cheolsookim-platform',
      github: 'github.com/cheolsookim',
      rightToWork: 'Settled status',
      summary:
        'Senior back-end engineer with nearly sixteen years building high-volume platforms in gaming and e-commerce, the last seven as technical lead, now for a team of 10. Designed a messaging platform handling 2 billion events a day and led a migration to AWS that saved c. £1.4m a year. Experienced in architecture, mentoring and reliability. Seeking a staff or principal engineering role in the UK.',
    },
    experience: [
      {
        id: 'x1', title: 'Technical Lead', officialTitle: 'General Manager', employer: 'Coupang',
        employerNote: 'Leading South Korean e-commerce company, listed on the NYSE, with over 14 million active customers',
        location: 'Seoul, South Korea', start: 'Jan 2020', end: 'Present', current: true, managedPeople: true,
        bullets: [
          'Lead a team of 10 engineers running the fulfilment events platform, which handles 2 billion events a day',
          'Designed the migration of 60 services from on-premises data centres to AWS, saving c. £1.4m a year',
          'Set service-level objectives across 25 services, improving availability from 99.5% to 99.95%',
          'Mentored 6 engineers, with 3 promoted to senior level within two years',
          'Present architecture proposals to the CTO and engineering leadership, and align 4 teams on a shared platform roadmap',
        ],
      },
      {
        id: 'x2', title: 'Senior Software Engineer', officialTitle: 'Deputy General Manager', employer: 'NCSoft',
        employerNote: 'South Korean games publisher, known for the Lineage and Guild Wars franchises',
        location: 'Seongnam, South Korea', start: 'Mar 2015', end: 'Dec 2019',
        scope: 'Core member of the live-service platform group of 18 engineers',
        bullets: [
          'Built a matchmaking and session service in Go supporting 1.5 million concurrent players',
          'Reduced game login latency by 55% by redesigning authentication and caching layers',
          'Introduced chaos testing and runbooks, cutting major outages from 9 to 2 a year',
          'Defined engineering standards for code review and API design across 5 game teams',
        ],
      },
      {
        id: 'x3', title: 'Software Engineer', officialTitle: 'Manager', employer: 'Nexon',
        employerNote: 'South Korean games company, publisher of MapleStory, with a large online player base',
        location: 'Seoul, South Korea', start: 'Mar 2011', end: 'Feb 2015',
        bullets: [
          'Developed billing and item services in Java for a platform with 10 million registered players',
          'Improved database throughput by 3x through sharding and index redesign',
          'Automated nightly data reconciliation, removing a daily manual task of 2 hours',
        ],
      },
    ],
    education: [
      {
        id: 'e1', qualification: 'MSc Computer Science', institution: 'KAIST', location: 'Daejeon, South Korea',
        start: 'Mar 2009', end: 'Feb 2011', details: 'Specialism in distributed systems',
      },
      {
        id: 'e2', qualification: 'BSc Computer Science', institution: 'Hanyang University', location: 'Seoul, South Korea',
        start: 'Mar 2003', end: 'Feb 2009', details: 'Studies interrupted by mandatory military service (Mar 2005–Dec 2006). GPA 4.1/4.5',
      },
    ],
    skills: ['Go', 'Java', 'Distributed systems architecture', 'Apache Kafka', 'PostgreSQL and DynamoDB', 'AWS', 'Kubernetes', 'Site reliability engineering', 'Service-level objectives', 'API design (gRPC and REST)', 'Capacity planning', 'Technical mentoring'],
    extras: {
      languages: 'Korean (native)',
      certifications: 'AWS Certified Solutions Architect - Professional (2022)',
      interests: '',
      references: 'Available on request',
    },
  },
};
