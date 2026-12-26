import type { Experience } from '~/types/Experience'

export const experience: Experience[] = [
  {
    company: 'HDWEBSOFT',
    role: 'Frontend Developer',
    period: 'Feb 2025 – Jun 2026',
    summary: 'Frontend delivery for production FinTech and transaction-compliance applications.',
    metrics: [
      { value: '30+', label: 'production screens delivered' },
      { value: '12', label: 'major features' },
      { value: '20%', label: 'fewer redundant API requests' },
      { value: '20+', label: 'legacy pages migrated to Vue 3' },
    ],
    highlights: [
      'Delivered 30+ production screens across 12 major features, handling requirements, UI implementation, API integration, and testing.',
      'Played a key role in migrating 20+ legacy pages from Vue 2 to Vue 3 with the Composition API, while supporting the existing desktop application and developing new mobile workflows.',
      'Reduced redundant API requests by 20% through request deduplication, Pinia caching, debounce/throttle, and pagination.',
      'Built reusable components and integrated RESTful APIs for authentication, token lifecycle, global error handling, and file uploads.',
      'Collaborated with BA, Backend, QA, UI/UX, and PM through GitLab merge requests and code reviews.',
    ],
  },
  {
    company: 'HDWEBSOFT',
    role: 'Backend Developer',
    period: '2026 – Present',
    summary: 'Backend development for an Amazon Selling Partner API integration platform.',
    metrics: [
      { value: '70%', label: 'fewer HTTP 429 errors' },
      { value: '90%+', label: 'less rate-limit waiting time' },
    ],
    highlights: [
      'Designed a burst-aware Redis distributed rate limiter aligned with Amazon SP-API usage plans, coordinating API requests across workers and services.',
      'Built asynchronous synchronization pipelines using Agenda.js for recurring polling and BullMQ for queue processing.',
      'Integrated Amazon Orders and Financial Events synchronization and migrated legacy integrations to newer SP-API versions.',
      'Implemented Elasticsearch search, filtering, and aggregation, and maintained synchronization with MongoDB.',
      'Investigated production issues involving API quotas, pagination, synchronization failures, and financial data consistency.',
    ],
  },
]
