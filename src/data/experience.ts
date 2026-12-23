export interface Role {
  title: string;
  place: string;
  dates: string;
  points: string[];
  project?: string;
}

// Newest first.
export const experience: Role[] = [
  {
    title: 'Hackathon participant',
    place: 'Hacknotts',
    dates: 'Oct 2025',
    points: ['Built Savezy, a personal-finance app, in an Agile team of 4.'],
    project: 'savezy',
  },
  {
    title: 'IEUK Virtual Internship',
    place: 'Tech and Engineering',
    dates: 'Jul 2025',
    points: [
      'Took part in AI and project management workshops with professionals from Google and Cisco.',
      'Ran a Sector Skills Project with Agile methods and Jira user stories.',
    ],
  },
  {
    title: 'Shop Assistant',
    place: 'The Food Warehouse',
    dates: 'Nov 2024 to Jun 2025',
    points: ['Served customers on the tills and shop floor, replenished stock and helped process deliveries.'],
  },
  {
    title: 'Warehouse Operative',
    place: 'Amazon',
    dates: 'Sep 2022 to Sep 2024',
    points: ['Achieved 98% picking accuracy.', 'Trained new employees.'],
  },
];
