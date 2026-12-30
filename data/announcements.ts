export const announcementCategories = [
  "Township Office",
  "Highway Department",
  "Assessor",
  "Township Clerk",
  "Cemetery District",
  "Board / Meetings",
  "Community Events",
  "General",
] as const;

export type AnnouncementCategory = (typeof announcementCategories)[number];

export type AnnouncementResource = {
  label: string;
  href: string;
  fileType?: "PDF" | "Image" | "Web page" | "Document";
  external?: boolean;
};

export type Announcement = {
  slug: string;
  title: string;
  summary: string;
  body: readonly (string | { heading: string; items: readonly string[] })[];
  contact?: {
    heading: string;
    name: string;
    role: string;
    department: string;
    phone: string;
    email: string;
  };
  category: AnnouncementCategory;
  publishedAt: string;
  expiresAt?: string;
  featured?: boolean;
  urgent?: boolean;
  attachment?: AnnouncementResource;
  externalLink?: AnnouncementResource;
  demo?: boolean;
};

// Minimum required fields: slug, title, summary, body, category, and publishedAt.
// expiresAt is the final America/Chicago calendar date the notice stays current.
export const announcements: readonly Announcement[] = [
  {
    slug: "zoning-petition-4697",
    title:
      "Public Notice – Proposed Commercial Solar Energy Facility (Zoning Petition No. 4697)",
    summary:
      "Kane County has received an application for a Special Use in the F-Farming District to allow for the development of a Commercial Solar Energy Facility in Plato Township, unincorporated Kane County, Illinois.",
    body: [
      {
        heading: "Project Details",
        items: [
          "Project name: SV CSG Baker Solar LLC",
          "Zoning Petition No.: 4697",
          "Location: North of IL Route 47, west of Burlington Road",
          "Property Identification Number (PIN): 05-31-400-025",
        ],
      },
      {
        heading: "Tentative Meeting Schedule",
        items: [
          "Zoning Board of Appeals (Public Hearing): Tuesday, February 9, 2027",
          "Development Committee: Tuesday, February 16, 2027",
          "Kane County Board: Tuesday, March 9, 2027",
        ],
      },
      "Application documents are available on the Kane County Zoning Petitions page under Petition No. 4697.",
    ],
    category: "Township Office",
    publishedAt: "2026-12-30",
    externalLink: {
      label: "View Kane County Zoning Petitions",
      href: "https://www.kanecountyil.gov/FDER/Pages/Development/BuildingAndZoning/Zoning-Petitions.aspx",
      fileType: "Web page",
      external: true,
    },
    contact: {
      heading: "Kane County Contact",
      name: "Natalie Zine",
      role: "Building and Zoning Division Manager",
      department: "Kane County Development & Community Services Department",
      phone: "630-232-3494",
      email: "zinenatalie@kanecountyil.gov",
    },
  },
  {
    slug: "community-concerns-regarding-coyote-sightings",
    title: "Community Concerns Regarding Coyote Sightings",
    summary:
      "Plato Township has received ongoing community concerns regarding coyote sightings in residential areas near Bowes Creek and Russell Road.",
    body: [
      "Plato Township has received ongoing community concerns regarding coyote sightings in residential areas near Bowes Creek and Russell Road. To address this proactively, the Township has contacted an Urban Coyote Specialist with a proven track record in other metro-area communities.",
      "To help the specialist better understand our local coyote population and patterns, we are asking for the community's assistance. Residents who observe a coyote in their neighborhood are encouraged to report the sighting and the condition of the animal at http://scientificwildlifemanagement.com/report-a-sighting.",
      "As coyotes are wild animals, residents should never actively search for or approach them. Please stay tuned for additional information as we continue to investigate this matter.",
    ],
    category: "Township Office",
    publishedAt: "2026-12-16",
    attachment: {
      label:
        "Evaluating Lethal Coyote Management in the Chicago Metropolitan Area Using a Conflict Recurrence Metric (PDF)",
      href: "/documents/evaluating-lethal-coyote-management-chicago-metropolitan-area.pdf",
      fileType: "PDF",
    },
    externalLink: {
      label: "http://scientificwildlifemanagement.com/report-a-sighting",
      href: "http://scientificwildlifemanagement.com/report-a-sighting",
      fileType: "Web page",
      external: true,
    },
  },
  {
    slug: "seeking-neighborhood-representatives",
    title: "Seeking Neighborhood Representatives",
    summary:
      "Help us connect our community. Plato Township is seeking neighborhood representatives for HOAs, subdivisions, and rural neighborhoods.",
    body: [
      "Plato Township is looking for neighborhood representatives to help connect our community, including HOAs, subdivisions, and rural neighborhoods.",
      "Please provide your neighborhood or HOA name, a contact person's name, and their preferred email address or phone number, with that person's permission.",
      "Contact the Township Supervisor at Supervisor@PlatoTwp.gov or 847-464-4228. The township website is www.platotwp.gov.",
    ],
    category: "Township Office",
    publishedAt: "2026-12-03",
    attachment: {
      label: "View Neighborhood Representatives Flyer",
      href: "/neighborhood-representatives.png",
      fileType: "Image",
    },
  },
  // Temporary homepage feature: current through October 12 in America/Chicago.
  {
    slug: "coat-drive-2026",
    title: "2026 Coat Drive",
    summary:
      "Hosted by State Senator Don DeWitte. September 28 – October 12, 2026. New and gently used coats for people of all ages are accepted.",
    body: [
      "State Senator Don DeWitte is hosting the 2026 Coat Drive from September 28 through October 12, 2026. New and gently used coats for people of all ages are accepted.",
      "View the coat-drive flyer for complete donation locations and details.",
    ],
    category: "Community Events",
    publishedAt: "2026-09-29",
    expiresAt: "2026-10-12",
    featured: true,
    attachment: {
      label: "View Coat Drive Flyer",
      href: "/coat-drive-2026.pdf",
      fileType: "PDF",
    },
  },
  {
    slug: "mobile-dmv-event-sycamore-october-14-2026",
    title: "Mobile DMV Event in Sycamore – October 14",
    summary:
      "A Mobile DMV event will be held in Sycamore for residents needing select driver's license, state ID, vehicle registration, and related services.",
    body: [
      "A Mobile DMV event will be held on Wednesday, October 14, 2026, from 10:00 AM to 2:00 PM at the DeKalb County Farm Bureau, 1350 W. Prairie Drive, Sycamore, IL 60178.",
      "Available services include REAL ID, driver's license renewal or correction, new or renewed State ID cards, vehicle registration and license plate sticker services, and organ and tissue donor registration.",
      "Registration is required, and space is limited. Use the registration link below to register for the event.",
      "Driver's tests will not be administered. Written and road tests are not available at Mobile DMV events.",
      "Information shared with Plato Township by the Office of State Representative Jeff Keicher.",
    ],
    category: "Community Events",
    publishedAt: "2026-09-18",
    expiresAt: "2026-10-14",
    featured: true,
    externalLink: {
      label: "Register for the Mobile DMV Event",
      href: "https://repkeicher.com/sycamore-mobile-dmv-event/",
      fileType: "Web page",
      external: true,
    },
  },
];

const toTimestamp = (date: string) =>
  new Date(`${date}T12:00:00.000Z`).getTime();

export const ANNOUNCEMENT_TIME_ZONE = "America/Chicago";

const platoTownshipDateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: ANNOUNCEMENT_TIME_ZONE,
});

export const getPlatoTownshipCalendarDate = (date = new Date()) => {
  const parts = Object.fromEntries(
    platoTownshipDateFormatter
      .formatToParts(date)
      .filter(({ type }) => type === "year" || type === "month" || type === "day")
      .map(({ type, value }) => [type, value]),
  );

  return `${parts.year}-${parts.month}-${parts.day}`;
};

export const formatAnnouncementDate = (date: string) =>
  new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(toTimestamp(date));

export const isAnnouncementExpired = (
  announcement: Announcement,
  referenceDate = new Date(),
) =>
  Boolean(
    announcement.expiresAt &&
      getPlatoTownshipCalendarDate(referenceDate) > announcement.expiresAt,
  );

const byStableIdentity = (a: Announcement, b: Announcement) => {
  if (a.slug !== b.slug) return a.slug < b.slug ? -1 : 1;
  if (a.title !== b.title) return a.title < b.title ? -1 : 1;
  return 0;
};

export const compareAnnouncementsByPublicationDate = (
  a: Announcement,
  b: Announcement,
) =>
  toTimestamp(b.publishedAt) - toTimestamp(a.publishedAt) ||
  byStableIdentity(a, b);

export const compareAnnouncementsByPriority = (
  a: Announcement,
  b: Announcement,
) => {
  const urgentDifference = Number(Boolean(b.urgent)) - Number(Boolean(a.urgent));
  if (urgentDifference) return urgentDifference;

  const featuredDifference =
    Number(Boolean(b.featured)) - Number(Boolean(a.featured));
  return featuredDifference || compareAnnouncementsByPublicationDate(a, b);
};

export const getActiveAnnouncements = (referenceDate = new Date()) =>
  announcements
    .filter((announcement) => !isAnnouncementExpired(announcement, referenceDate))
    .toSorted(compareAnnouncementsByPublicationDate);

export const getArchivedAnnouncements = (referenceDate = new Date()) =>
  announcements
    .filter((announcement) => isAnnouncementExpired(announcement, referenceDate))
    .toSorted(compareAnnouncementsByPublicationDate);

export const getHomepageAnnouncements = (
  limit = 3,
  referenceDate = new Date(),
) =>
  getActiveAnnouncements(referenceDate)
    .toSorted(compareAnnouncementsByPriority)
    .slice(0, limit);

export const getPriorityAnnouncement = (referenceDate = new Date()) =>
  getActiveAnnouncements(referenceDate)
    .filter((announcement) => announcement.urgent || announcement.featured)
    .toSorted(compareAnnouncementsByPriority)[0];

export const getAnnouncementBySlug = (slug: string) =>
  announcements.find((announcement) => announcement.slug === slug);
