export interface Picture {
  src: string
  alt: string
  width: number
  height: number
}

export interface Project {
  name: string
  summary: string
  /** Only projects that are live, and that anyone can open, have these. */
  slug?: string
  url?: string
  domain?: string
  /** Who uses it, for one that is live but has nothing for the public to open. */
  inUse?: string
  picture?: Picture
}

const desktop = (src: string, alt: string): Picture => ({
  src,
  alt,
  width: 2160,
  height: 1350,
})

const phone = (src: string, alt: string): Picture => ({
  src,
  alt,
  width: 780,
  height: 1688,
})

export const horizonHunt = {
  name: 'Horizon Hunt Safaris',
  summary:
    'Travellers search by destination, date and budget, then book their safari and pay online.',
  slug: 'horizon-hunt-safaris',
  url: 'https://www.horizonhuntsafaris.com',
  domain: 'horizonhuntsafaris.com',
  picture: desktop(
    '/work/horizon-hunt-desktop.webp',
    'Horizon Hunt Safaris home page on a computer'
  ),
  phonePicture: phone(
    '/work/horizon-hunt-phone.webp',
    'Horizon Hunt Safaris home page on a phone'
  ),
} satisfies Project & { phonePicture: Picture }

export const footloose = {
  name: 'Footloose Adventures',
  summary:
    'Safari and coast trips from Nairobi, with tours, destinations and booking on one site.',
  slug: 'footloose-adventures',
  url: 'https://www.footlooseadventures.co.ke',
  domain: 'footlooseadventures.co.ke',
  picture: desktop(
    '/work/footloose-desktop.webp',
    'Footloose Adventures home page on a computer'
  ),
  phonePicture: phone(
    '/work/footloose-phone.webp',
    'Footloose Adventures home page on a phone'
  ),
} satisfies Project & { phonePicture: Picture }

export const brixa: Project = {
  name: 'Brixa HMIS',
  summary:
    'Hospital software that follows a patient from the front desk to the lab, the pharmacy and the cashier.',
  // Its address is a sign-in page for the hospital's staff, so it is not linked.
  inUse: 'In use at a hospital',
  picture: {
    src: '/work/brixa.webp',
    alt: 'A doctor’s screen in Brixa HMIS for reviewing lab results, filled with sample data',
    width: 1366,
    height: 768,
  },
}

export const cvcraft: Project = {
  name: 'CVCraft Kenya',
  summary: 'Make a CV on your phone by typing straight onto the page.',
}

const brixaHomes: Project = {
  name: 'Brixa Home Management',
  summary:
    'Holiday home hosts each get their own booking site, with guests paying them directly by M-Pesa.',
}

const schoolOffice: Project = {
  name: 'School office',
  summary:
    'Fees, marks, report cards and M-Pesa payments for primary and junior schools.',
}

const boldAfrica: Project = {
  name: 'Bold Africa Adventures',
  summary: 'A safari company’s tours, destinations and online booking.',
}

const tourOps: Project = {
  name: 'TourOps',
  summary: 'Back-office software for companies that run tours.',
}

/** The live ones that anyone can open. Brixa HMIS is live too, and has no link. */
export const liveSites = [horizonHunt, footloose]

/** Shown on the home page as text, because there are no screenshots yet. */
export const upcomingWork = [
  brixaHomes,
  schoolOffice,
  boldAfrica,
  tourOps,
]

export const workByTrade: { trade: string; projects: Project[] }[] = [
  {
    trade: 'Safari companies',
    projects: [horizonHunt, footloose, boldAfrica, tourOps],
  },
  { trade: 'Hospitals', projects: [brixa] },
  { trade: 'Schools', projects: [schoolOffice] },
  { trade: 'Holiday homes', projects: [brixaHomes] },
  { trade: 'Job seekers', projects: [cvcraft] },
]

export interface CaseStudy {
  project: typeof horizonHunt
  intro: string
  parts: { title: string; text: string; picture?: Picture }[]
}

export const caseStudies: CaseStudy[] = [
  {
    project: horizonHunt,
    intro:
      'A safari company in Diani, on the coast. Its site takes someone from looking at lions to a paid booking without a phone call.',
    parts: [
      {
        title: 'The price adds itself up',
        text: 'Every tour says what’s included and what isn’t. Beside that, customers choose how many people are coming and watch the total change before they’ve typed in a name.',
        picture: desktop(
          '/work/horizon-hunt-tour-desktop.webp',
          'A tour page listing what is included, with a booking panel showing the price per person and the total'
        ),
      },
      {
        title: 'Questions arrive with the tour attached',
        text: 'Someone who isn’t ready to book can ask first. The form already knows which tour they were reading, so nobody has to write back and ask which one they meant.',
        picture: phone(
          '/work/horizon-hunt-question-phone.webp',
          'The question form on a phone, with the tour’s name already filled in as the subject'
        ),
      },
      {
        title: 'Paid by card or mobile money',
        text: 'Customers pay right after they book. When the price is in shillings they can also choose M-Pesa and approve it on their own phone.',
      },
      {
        title: 'Run by the company, not by us',
        text: 'Staff add tours, change prices, write articles, and check bookings and payments from their own admin pages.',
      },
    ],
  },
  {
    project: footloose,
    intro:
      'A licensed tour operator in Nairobi. Some of its trips are six days on foot with camels, so the site has plenty to explain before anyone books.',
    parts: [
      {
        title: 'Every day is written out',
        text: 'A walking safari is hard to picture from home. Each tour page goes day by day: where you walk, where you sleep and which meals you get.',
        picture: phone(
          '/work/footloose-itinerary-phone.webp',
          'A tour itinerary on a phone, with the first two days of a walking safari'
        ),
      },
      {
        title: 'The price follows the season',
        text: 'Rates change through the year. Customers pick their dates first, and the price is set by the day the trip starts.',
        picture: desktop(
          '/work/footloose-itinerary-desktop.webp',
          'A tour page with the itinerary on the left and a panel for choosing travel dates on the right'
        ),
      },
      {
        title: 'Bookings live in an account',
        text: 'Customers sign in to finish a booking, so they can come back later to check it or change it.',
      },
      {
        title: 'The company sets the seasons',
        text: 'Staff enter their own seasonal rates, tours and photos, and see bookings and payments in one place.',
      },
    ],
  },
]
