export const departments = [
  { value: "HR", label: "Human Resources" },
  { value: "IT", label: "Information Technology" },
  { value: "SALES", label: "Sales" },
  { value: "FIN", label: "Finance" },
  { value: "OPS", label: "Operations" },
];

export const maritalStatuses = [
  { value: "single", label: "Single" },
  { value: "married", label: "Married" },
  { value: "divorced", label: "Divorced" },
  { value: "widowed", label: "Widowed" },
  { value: "prefer_not", label: "Prefer not to say" },
];

export const skillOptions = [
  "React",
  "TypeScript",
  "Node.js",
  "Python",
  "SQL",
  "AWS",
  "Docker",
  "Kubernetes",
  "GraphQL",
  "Next.js",
];

/** Managers for autocomplete / search select */
export const managers = [
  { id: "mgr-01", name: "Sarah Chen", department: "IT" },
  { id: "mgr-02", name: "James Wilson", department: "HR" },
  { id: "mgr-03", name: "Priya Nair", department: "Sales" },
  { id: "mgr-04", name: "Michael Brown", department: "IT" },
  { id: "mgr-05", name: "Elena Rossi", department: "Finance" },
  { id: "mgr-06", name: "David Kim", department: "Operations" },
];

/** Nested organization tree (HRMS-style) */
export const organizationTree = [
  {
    id: "root-acme",
    label: "Acme Global",
    children: [
      {
        id: "div-tech",
        label: "Technology Division",
        children: [
          { id: "team-fe", label: "Frontend Chapter" },
          { id: "team-be", label: "Backend Chapter" },
          { id: "team-data", label: "Data & AI" },
        ],
      },
      {
        id: "div-growth",
        label: "Growth & Revenue",
        children: [
          { id: "team-sales", label: "Enterprise Sales" },
          { id: "team-mkt", label: "Marketing" },
        ],
      },
      {
        id: "div-people",
        label: "People & Places",
        children: [
          { id: "team-hr", label: "Talent Acquisition" },
          { id: "team-ops", label: "Workplace Ops" },
        ],
      },
    ],
  },
];
