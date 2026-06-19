import { picsumUrl } from "./images";

export const MANAGEMENT_INTRO = {
  eyebrow: "Company",
  title: "MAPNA Group — Management Team",
  intro:
    "MAPNA Group's leadership structure comprises the Board of Directors, executive management, and specialized working groups that guide strategy, governance, and operational excellence across the group's diversified industrial portfolio.",
  boardOfDirectors: {
    title: "Board of Directors",
    description:
      "The Board of Directors provides strategic oversight, approves major investments and policies, and ensures alignment with shareholder interests and regulatory requirements. Members bring expertise in engineering, finance, energy, and industrial management.",
    responsibilities: [
      "Define group-wide strategy, capital allocation, and long-term business objectives;",
      "Appoint and oversee executive management and key subsidiary leadership;",
      "Review financial performance, risk management, and compliance frameworks;",
      "Approve major contracts, mergers, acquisitions, and divestitures;",
      "Ensure transparency, ethical conduct, and corporate governance standards;",
    ],
  },
  downloadCv: {
    label: "Download Board CV",
    description: "Complete curriculum vitae profiles of board members, including professional background and qualifications.",
    href: "/documents/mapna-board-cv.pdf",
    fileName: "mapna-board-cv.pdf",
  },
} as const;

export const BOARD_MEMBERS = [
  {
    id: "chairman",
    name: "Dr. Abbas Aliabadi",
    role: "Chairman of the Board",
    imageSeed: "board-chairman",
    bio: "Provides strategic leadership and governance oversight across MAPNA Group's power, oil & gas, and mobility divisions.",
  },
  {
    id: "vice-chair",
    name: "Eng. Mohammad Reza",
    role: "Vice Chairman",
    imageSeed: "board-vice-chair",
    bio: "Supports board deliberations on capital projects, subsidiary performance, and long-term industrial policy.",
  },
  {
    id: "member-1",
    name: "Dr. Hassan Karimi",
    role: "Board Member",
    imageSeed: "board-member-1",
    bio: "Brings deep expertise in energy systems engineering and large-scale EPC project evaluation.",
  },
  {
    id: "member-2",
    name: "Eng. Ali Mohammadi",
    role: "Board Member",
    imageSeed: "board-member-2",
    bio: "Advises on manufacturing capacity, supply-chain resilience, and technology localization programs.",
  },
  {
    id: "member-3",
    name: "Dr. Sara Ahmadi",
    role: "Board Member",
    imageSeed: "board-member-3",
    bio: "Focuses on financial governance, risk frameworks, and investor-relations transparency.",
  },
  {
    id: "member-4",
    name: "Eng. Reza Hosseini",
    role: "Board Member",
    imageSeed: "board-member-4",
    bio: "Contributes operational insight on rail mobility, electrification, and cross-division coordination.",
  },
] as const;

export const EXECUTIVE_BOARD = {
  title: "Executive Board",
  intro:
    "The Executive Board implements board-approved strategy and manages day-to-day operations across MAPNA Group's subsidiaries and business divisions.",
  members: [
    {
      name: "Khalil Behbahani",
      role: "Chief Executive Officer",
      focus: "Group strategy, investor relations, and cross-division coordination",
    },
    {
      name: "Eng. Farhad Nouri",
      role: "Deputy CEO — Power & Water",
      focus: "Thermal and renewable power projects, CHP, and desalination",
    },
    {
      name: "Dr. Maryam Sadeghi",
      role: "Deputy CEO — Oil, Gas & Petrochemicals",
      focus: "Onshore and offshore EPC, equipment supply, and field development",
    },
    {
      name: "Eng. Amir Kazemi",
      role: "Deputy CEO — Mobility",
      focus: "Rail transportation, locomotive manufacturing, and electrification",
    },
    {
      name: "Dr. Hossein Rahimi",
      role: "Chief Financial Officer",
      focus: "Financial planning, treasury, and investment frameworks",
    },
    {
      name: "Eng. Leila Moradi",
      role: "Chief Technology Officer",
      focus: "R&D, technology localization, and innovation programs",
    },
  ],
} as const;

export const WORKING_GROUP = {
  title: "Working Group",
  intro:
    "Specialized working groups support the executive board with cross-functional coordination on governance, sustainability, and strategic initiatives.",
  groups: [
    {
      name: "Audit & Risk Committee",
      description:
        "Oversees internal audit, financial reporting integrity, and enterprise risk management across group companies.",
    },
    {
      name: "Nomination & Remuneration Committee",
      description:
        "Evaluates board and executive appointments, succession planning, and compensation frameworks.",
    },
    {
      name: "Strategy & Investment Committee",
      description:
        "Reviews major capital projects, market expansion plans, and long-term investment priorities.",
    },
    {
      name: "HSE & Sustainability Working Group",
      description:
        "Coordinates health, safety, environmental standards, and sustainability reporting across operations.",
    },
    {
      name: "Technology & Innovation Council",
      description:
        "Aligns R&D roadmaps, technology transfer agreements, and localization initiatives with group strategy.",
    },
  ],
} as const;

export function memberImageUrl(seed: string) {
  return picsumUrl(seed, 400, 500);
}
