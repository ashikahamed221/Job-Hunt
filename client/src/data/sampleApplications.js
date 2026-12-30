export const sampleApplications = [
  {
    id: 1,
    company: 'Northstar Analytics',
    initials: 'NA',
    color: 'cyan',
    role: 'Product Design Intern',
    skillsRequired: 'Figma, prototyping, user research',
    experience: '0–1 years',
    batch: '2027',
    ctc: '$32/hour',
    location: 'Boston, MA',
    applicationLink: 'https://careers.example.com/northstar/product-design',
    jobDescription: 'Partner with product designers to research, prototype, and improve user experiences across the Northstar platform.',
    appliedDate: '2026-12-18',
    deadline: '2027-01-16',
    status: 'Interviewing',
  },
  {
    id: 2,
    company: 'Meridian Labs',
    initials: 'ML',
    color: 'grape',
    role: 'Frontend Developer',
    skillsRequired: 'React, JavaScript, CSS, accessibility',
    experience: '0–2 years',
    batch: '2027',
    ctc: '$88,000–$105,000/year',
    location: 'Remote',
    applicationLink: 'https://careers.example.com/meridian/frontend',
    jobDescription: 'Build accessible, responsive product experiences with the frontend platform team.',
    appliedDate: '2026-12-16',
    deadline: '2027-01-20',
    status: 'Applied',
  },
  {
    id: 3,
    company: 'BrightPath Health',
    initials: 'BH',
    color: 'teal',
    role: 'UX Research Intern',
    skillsRequired: 'Interviewing, survey design, synthesis',
    experience: 'Internship or project experience',
    batch: '2027',
    ctc: '$28/hour',
    location: 'Chicago, IL',
    applicationLink: 'https://careers.example.com/brightpath/ux-research',
    jobDescription: 'Support user interviews and turn research findings into practical product recommendations.',
    appliedDate: '2026-12-12',
    deadline: '2027-01-10',
    status: 'No Response',
  },
  {
    id: 4,
    company: 'Greenline Software',
    initials: 'GS',
    color: 'orange',
    role: 'Software Engineer Intern',
    skillsRequired: 'Python, APIs, testing',
    experience: '0–1 years',
    batch: '2027',
    ctc: '$35/hour',
    location: 'Austin, TX',
    applicationLink: 'https://careers.example.com/greenline/software-intern',
    jobDescription: 'Work with engineers to develop and test features for Greenline customer products.',
    appliedDate: '2026-12-10',
    deadline: '2027-01-05',
    status: 'Rejected',
  },
  {
    id: 5,
    company: 'Orbit Financial',
    initials: 'OF',
    color: 'indigo',
    role: 'Business Analyst Intern',
    skillsRequired: 'Excel, SQL, communication',
    experience: '0–1 years',
    batch: '2027',
    ctc: '$30/hour',
    location: 'New York, NY',
    applicationLink: 'https://careers.example.com/orbit/business-analyst',
    jobDescription: 'Help analyze business performance and prepare concise reporting for product teams.',
    appliedDate: '2026-12-08',
    deadline: '2027-01-12',
    status: 'Interviewing',
  },
  {
    id: 6,
    company: 'Summit Retail',
    initials: 'SR',
    color: 'pink',
    role: 'Data Analyst',
    skillsRequired: 'SQL, spreadsheets, data visualization',
    experience: '0–2 years',
    batch: '2027',
    ctc: '$82,000–$96,000/year',
    location: 'Seattle, WA',
    applicationLink: 'https://careers.example.com/summit/data-analyst',
    jobDescription: 'Analyze customer and store data to help teams make informed decisions.',
    appliedDate: '2026-12-05',
    deadline: '2027-01-22',
    status: 'Saved',
    saved: true,
  },
  {
    id: 7,
    company: 'Cedar & Coast',
    initials: 'CC',
    color: 'lime',
    role: 'Marketing Coordinator',
    skillsRequired: 'Writing, social media, organization',
    experience: '0–2 years',
    batch: '2027',
    ctc: '$62,000–$72,000/year',
    location: 'Remote',
    applicationLink: 'https://careers.example.com/cedar-coast/marketing',
    jobDescription: 'Coordinate campaign content and help maintain a consistent brand presence across channels.',
    appliedDate: '2026-12-02',
    deadline: '2027-01-08',
    status: 'Applied',
  },
];

export function formatApplicationDate(value) {
  if (!value) return '—';

  const date = value instanceof Date ? value : new Date(`${value}T12:00:00`);
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  }).format(date);
}

export function toDateInputValue(value) {
  if (!value) return null;
  if (value instanceof Date) return value;

  const date = new Date(`${value}T12:00:00`);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function toStoredDate(value) {
  if (!value) return '';

  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value;
  }

  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return '';

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
