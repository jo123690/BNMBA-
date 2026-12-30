export interface BoardMember {
  name: string;
  role: string;
  company: string;
  photo: string;
  linkedinUrl: string;
  isOfficer?: boolean;
}

export interface AnnualSponsor {
  name: string;
  logo: string;
  width: number;
  height: number;
}

export interface MemberCompany {
  name: string;
  url: string;
  logo: string;
}

export interface BnmbaEvent {
  id: string;
  title: string;
  category: "Networking" | "Signature";
  date: string;
  time: string;
  location: string;
  summary: string;
  image?: string;
  featured?: boolean;
  memberPrice: string;
  nonMemberPrice: string;
  spotsStatus: string;
  registrationUrl?: string;
  comingSoon?: boolean;
}

export interface SponsorshipTier {
  name: string;
  price: string;
  description: string;
  perks: string[];
  highlighted?: boolean;
}

export const SITE_INFO = {
  name: "Buffalo Niagara Mortgage Bankers Association",
  shortName: "BNMBA",
  domain: "bnmba.org",
  region: "Buffalo Niagara & Western New York",
  email: "info@bnmba.org",
  corporateDues: "$250",
  duesPeriod: "per year",
  mission:
    "To promote education and serve as a collaborative forum for sharing information and ideas within the mortgage industry—advocating for mortgage professionals, upholding high industry standards, and strengthening relationships with our business partners and Western New York community.",
};

export const ANNUAL_SPONSORS: AnnualSponsor[] = [
  {
    name: "LenderLogix",
    logo: "/images/sponsors/lenderlogix.webp",
    width: 300,
    height: 220,
  },
  {
    name: "IREM Solutions",
    logo: "/images/sponsors/irem.webp",
    width: 300,
    height: 120,
  },
  {
    name: "Cheryl Stein Law Firm, PLLC",
    logo: "/images/sponsors/cheryl-stein-law-firm.webp",
    width: 300,
    height: 188,
  },
];

export const STRATEGIC_PILLARS = [
  {
    number: "01",
    title: "Education & Market Intelligence",
    description:
      "Executive forums, regulatory briefings, and continuing education workshops that keep Western New York lenders ahead of compliance shifts, technology adoption, and housing market trends.",
  },
  {
    number: "02",
    title: "Executive Networking & Community",
    description:
      "High-trust gatherings—from our Kickoff Event and Annual Golf Outing to charitable initiatives—connecting loan officers, underwriters, attorneys, and fintech leaders.",
  },
  {
    number: "03",
    title: "Unified Industry Advocacy",
    description:
      "Representing the collective voice of Buffalo Niagara mortgage professionals on legislative and regulatory issues while championing ethical lending standards and sustainable homeownership.",
  },
];

export const BOARD_MEMBERS: BoardMember[] = [
  {
    name: "Gary Baumann",
    role: "President",
    company: "MGIC",
    photo: "/images/board/gary-baumann.webp",
    linkedinUrl: "https://www.linkedin.com/search/results/people/?keywords=Gary%20Baumann%20MGIC",
    isOfficer: true,
  },
  {
    name: "Tim Welch",
    role: "Vice President",
    company: "KeyBank",
    photo: "/images/board/tim-welch.avif",
    linkedinUrl: "https://www.linkedin.com/search/results/people/?keywords=Tim%20Welch%20KeyBank%20Buffalo",
    isOfficer: true,
  },
  {
    name: "Gail Lattimore",
    role: "Secretary",
    company: "M&T Bank",
    photo: "/images/board/gail-lattimore.webp",
    linkedinUrl: "https://www.linkedin.com/search/results/people/?keywords=Gail%20Lattimore%20M%26T%20Bank",
    isOfficer: true,
  },
  {
    name: "Annette Kopp",
    role: "Treasurer",
    company: "Premium Mortgage",
    photo: "/images/board/annette-kopp.webp",
    linkedinUrl: "https://www.linkedin.com/search/results/people/?keywords=Annette%20Kopp%20Premium%20Mortgage",
    isOfficer: true,
  },
  {
    name: "Michael Kozlowski",
    role: "Director",
    company: "Northwest Bank",
    photo: "/images/board/michael-kozlowski.webp",
    linkedinUrl: "https://www.linkedin.com/search/results/people/?keywords=Michael%20Kozlowski%20Northwest%20Bank",
  },
  {
    name: "Julie DeGlopper",
    role: "Director",
    company: "M&T Bank",
    photo: "/images/board/julie-deglopper.webp",
    linkedinUrl: "https://www.linkedin.com/search/results/people/?keywords=Julie%20DeGlopper%20M%26T%20Bank",
  },
  {
    name: "Kevin Horan",
    role: "Director",
    company: "1st Priority Mortgage",
    photo: "/images/board/kevin-horan.webp",
    linkedinUrl: "https://www.linkedin.com/search/results/people/?keywords=Kevin%20Horan%201st%20Priority%20Mortgage",
  },
  {
    name: "Darrel Lloyd",
    role: "Director",
    company: "IREM Solutions",
    photo: "/images/board/darrel-lloyd.webp",
    linkedinUrl: "https://www.linkedin.com/search/results/people/?keywords=Darrel%20Lloyd%20IREM%20Solutions",
  },
  {
    name: "Ed Negron",
    role: "Director",
    company: "Tompkins Community Bank",
    photo: "/images/board/ed-negron.webp",
    linkedinUrl: "https://www.linkedin.com/search/results/people/?keywords=Ed%20Negron%20Tompkins%20Bank",
  },
  {
    name: "Patrick O'Brien",
    role: "Director",
    company: "LenderLogix",
    photo: "/images/board/patrick-obrien.webp",
    linkedinUrl: "https://www.linkedin.com/in/patrick-o-brien-lenderlogix",
  },
  {
    name: "Dara Ordon",
    role: "Director",
    company: "Cheryl Stein Law Firm, PLLC",
    photo: "/images/board/dara-ordon.webp",
    linkedinUrl: "https://www.linkedin.com/search/results/people/?keywords=Dara%20Ordon%20Buffalo",
  },
  {
    name: "Stephen Pezzino",
    role: "Director",
    company: "Premium Mortgage",
    photo: "/images/board/stephen-pezzino.webp",
    linkedinUrl: "https://www.linkedin.com/search/results/people/?keywords=Stephen%20Pezzino%20Premium%20Mortgage",
  },
  {
    name: "Jim Johnson",
    role: "Director",
    company: "Cornerstone Community FCU",
    photo: "/images/board/jim-johnson.webp",
    linkedinUrl: "https://www.linkedin.com/search/results/people/?keywords=Jim%20Johnson%20Cornerstone%20Community%20FCU",
  },
];

export const MEMBER_COMPANIES: MemberCompany[] = [
  {
    name: "1st Priority Mortgage",
    url: "https://www.1stprioritymortgage.com/",
    logo: "/images/members/1st-priority-mortgage.svg",
  },
  {
    name: "Block, Longo, LaMarca & Brzezinski, PC",
    url: "https://www.blockandlongo.com/",
    logo: "/images/members/block-longo.png",
  },
  {
    name: "Boorman Law, PLLC",
    url: "https://www.boormanlegal.com/",
    logo: "/images/members/boorman-law.png",
  },
  {
    name: "Cheryl Stein Law Firm, PLLC",
    url: "https://cherylsteinlaw.com/",
    logo: "/images/sponsors/cheryl-stein-law-firm.webp",
  },
  {
    name: "Cornerstone Community FCU",
    url: "https://www.ccfcu.org/",
    logo: "/images/members/cornerstone-fcu.svg",
  },
  {
    name: "Cross State Funding",
    url: "https://www.crossstatefunding.com/",
    logo: "/images/members/cross-state-funding.png",
  },
  {
    name: "The Dorr Agency",
    url: "https://www.comparioninsurance.com/ny/buffalo/matthew-dorr",
    logo: "/images/members/dorr-agency.svg",
  },
  {
    name: "Enact Mortgage Insurance",
    url: "https://www.enactmi.com/",
    logo: "/images/members/enact-mi.svg",
  },
  {
    name: "Essent Guaranty",
    url: "https://www.essent.us/",
    logo: "/images/members/essent-guaranty.svg",
  },
  {
    name: "Fairway Independent Mortgage",
    url: "https://www.fairwayindependentmc.com/",
    logo: "/images/members/fairway-mortgage.svg",
  },
  {
    name: "Homestead Funding",
    url: "https://www.homesteadfunding.com/",
    logo: "/images/members/homestead-funding.png",
  },
  {
    name: "HUNT Mortgage Corporation",
    url: "https://www.huntmortgage.com/",
    logo: "/images/members/hunt-mortgage.png",
  },
  {
    name: "IREM Solutions",
    url: "https://www.iremsolutions.com/",
    logo: "/images/sponsors/irem.webp",
  },
  {
    name: "KeyBank",
    url: "https://www.key.com/",
    logo: "/images/members/keybank.svg",
  },
  {
    name: "Law Office of Carolyn Leed",
    url: "https://www.cleedlaw.com/",
    logo: "/images/members/carolyn-leed-law.png",
  },
  {
    name: "LenderLogix",
    url: "https://www.lenderlogix.com/",
    logo: "/images/sponsors/lenderlogix.webp",
  },
  {
    name: "M&T Bank",
    url: "https://www.mtb.com/",
    logo: "/images/members/mt-bank.svg",
  },
  {
    name: "Magis Funding",
    url: "https://www.magisfunding.com/",
    logo: "/images/members/magis-funding.png",
  },
  {
    name: "Marrano Homes",
    url: "https://www.marrano.com/",
    logo: "/images/members/marrano-homes.svg",
  },
  {
    name: "Mortgage Guaranty Insurance Corp. (MGIC)",
    url: "https://www.mgic.com/",
    logo: "/images/members/mgic.svg",
  },
  {
    name: "National MI",
    url: "https://www.nationalmi.com/",
    logo: "/images/members/national-mi.svg",
  },
  {
    name: "Northwest Bank",
    url: "https://www.northwest.com/",
    logo: "/images/members/northwest-bank.png",
  },
  {
    name: "Premium Mortgage",
    url: "https://www.premiummortgage.com/",
    logo: "/images/members/premium-mortgage.png",
  },
  {
    name: "TK Valuation",
    url: "https://www.appraiserxsites.com/tkval",
    logo: "/images/members/tk-valuation.svg",
  },
  {
    name: "Tompkins Community Bank",
    url: "https://www.tompkinsbank.com/",
    logo: "/images/members/tompkins-bank.svg",
  },
  {
    name: "Vallone Law, PLLC",
    url: "https://www.superlawyers.com/new-york/lawyer/eric-t-vallone/538e12d5-e51c-42cb-b72d-327c527e02df.html",
    logo: "/images/members/vallone-law.svg",
  },
];

export const UPCOMING_EVENTS: BnmbaEvent[] = [
  {
    id: "bnmba-kickoff-event",
    title: "BNMBA Kickoff Event",
    category: "Networking",
    date: "February 25, 2027",
    time: "6:00 PM",
    location: "Big Ditch Brewing Company • Downtown Buffalo",
    summary:
      "Kick off 2027 with fellow Buffalo Niagara mortgage bankers, lenders, attorneys, and industry partners at Big Ditch Brewing Company for drinks, networking, and a look at the year ahead.",
    image: "/images/events-networking.png",
    featured: true,
    memberPrice: "$30",
    nonMemberPrice: "$40",
    spotsStatus: "Registration Open",
    registrationUrl: "https://bnmba.org/wp-content/uploads/2026/12/bnmba-2027-kickoff.html",
  },
  {
    id: "annual-golf-tournament",
    title: "BNMBA Annual Golf Outing & Dinner",
    category: "Signature",
    date: "September 14, 2027",
    time: "10:30 AM Shotgun • Dinner at 5:00 PM",
    location: "Western New York Championship Course",
    summary:
      "BNMBA's premier annual outing. Reserve a corporate foursome, host a tee sponsorship, and connect with decision-makers across Buffalo Niagara's housing finance ecosystem.",
    image: "/images/events-golf.png",
    featured: true,
    memberPrice: "$165 / Golfer",
    nonMemberPrice: "$195 / Golfer",
    spotsStatus: "Registration Coming Soon",
    comingSoon: true,
  },
];

export const MEMBERSHIP_BENEFITS = [
  {
    title: "All-Employee Coverage",
    description:
      "One $250 annual corporate membership extends full BNMBA member benefits to every employee across your Western New York branch or firm.",
  },
  {
    title: "Preferred Event Pricing",
    description:
      "Substantial member discounts on our Kickoff Event, educational workshops, networking gatherings, and our Annual Golf Outing.",
  },
  {
    title: "Board & Committee Eligibility",
    description:
      "Shape the future of Buffalo Niagara's mortgage industry with eligibility to serve on BNMBA committees and run for the Board of Directors.",
  },
  {
    title: "Regulatory & Market Briefings",
    description:
      "Timely updates on New York State legislative changes, federal compliance shifts, and local housing finance initiatives.",
  },
  {
    title: "Priority Sponsorship Visibility",
    description:
      "First access to event sponsorships, table showcases, and brand recognition in front of regional banking and real estate leaders.",
  },
  {
    title: "Direct Peer Network",
    description:
      "Build lasting partnerships with lenders, credit unions, MI providers, settlement attorneys, appraisers, and mortgage tech firms.",
  },
];

export const SPONSORSHIP_TIERS: SponsorshipTier[] = [
  {
    name: "Event Partner",
    price: "$500",
    description: "Ideal for targeted brand visibility at a BNMBA educational or networking gathering.",
    perks: [
      "Logo placement on event signage and digital invitations",
      "2 complimentary event registrations",
      "Brief verbal recognition during opening remarks",
      "Display space for company collateral",
    ],
  },
  {
    name: "Signature Golf Sponsor",
    price: "$1,500",
    description: "Premier visibility at BNMBA's highest-attendance annual outing.",
    perks: [
      "Includes 1 Corporate Foursome at the Annual Golf Outing",
      "Prominent tee/green signage and dinner recognition",
      "Featured logo placement on bnmba.org homepage",
      "Priority recognition in member communications",
    ],
    highlighted: true,
  },
  {
    name: "Annual Corporate Sponsor",
    price: "$3,000",
    description: "Year-round leadership recognition across every BNMBA event and communication.",
    perks: [
      "Includes annual BNMBA Corporate Membership ($250 value)",
      "Presenting sponsor billing on bnmba.org all year",
      "2 Corporate Foursomes at the Annual Golf Outing",
      "Dedicated spotlight in member newsletters & website",
    ],
  },
];
