
export interface SearchItem {
  id: string;
  title: string;
  description: string;
  category: 'Research' | 'Event' | 'Institutional';
  link: string;
}

export const staticSearchData: SearchItem[] = [
  // Institutional Data
  {
    id: 'inst-1',
    title: 'Personnel Costs',
    description: 'Annual budgetary allocation for personnel costs (2024): N438,566,232.96',
    category: 'Institutional',
    link: '/giving/data'
  },
  {
    id: 'inst-2',
    title: 'Overhead Costs',
    description: 'Annual budgetary allocation for overhead costs (2024): N249,676,465.00',
    category: 'Institutional',
    link: '/giving/data'
  },
  {
    id: 'inst-3',
    title: 'Capital Expenditure',
    description: 'Annual budgetary allocation for capital expenditure (2024): N547,745,538.00',
    category: 'Institutional',
    link: '/giving/data'
  },
  {
    id: 'inst-4',
    title: 'TETFund Physical Infrastructure',
    description: 'Physical Infrastructure/Program Upgrade: N850,000,000.00',
    category: 'Institutional',
    link: '/giving/data'
  },
  {
    id: 'inst-5',
    title: 'Current Student Population',
    description: '5,000+ Students Enrolled Across All Disciplines',
    category: 'Institutional',
    link: '/giving/data'
  },
  
  // Events (from mock/wp data expectations)
  {
    id: 'event-1',
    title: 'Annual Research Conference 2026',
    description: 'Showcase of scientific discovery and academic excellence.',
    category: 'Event',
    link: '/events'
  },
  {
    id: 'event-2',
    title: 'Innovation Summit',
    description: 'Strategic gathering for technological advancement and networking.',
    category: 'Event',
    link: '/events'
  },
  {
    id: 'event-3',
    title: 'TETFund Project Showcase',
    description: 'Exhibition of completed TETFund-sponsored infrastructure and research projects.',
    category: 'Event',
    link: '/events'
  }
];
