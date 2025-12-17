export const menuList = [
  {
    id: 0,
    name: "dashboard",
    path: "/",
    icon: "feather-airplay",
    dropdownMenu: [
      { id: 1, name: "Overview", path: "/dashboard/overview", subdropdownMenu: false },
      { id: 2, name: "Live Jobs Map", path: "/dashboard/live-jobs", subdropdownMenu: false },
    ],
  },

  {
    id: 1,
    name: "users",
    path: "#",
    icon: "feather-users",
    dropdownMenu: [
      { id: 1, name: "Car Owners", path: "/users/owners", subdropdownMenu: false },
      { id: 2, name: "Service Providers", path: "/users/providers", subdropdownMenu: false },
      { id: 3, name: "Admin Roles", path: "/users/admin-roles", subdropdownMenu: false },
    ],
  },

  {
    id: 2,
    name: "marketplace",
    path: "#",
    icon: "feather-layers",
    dropdownMenu: [
      // { id: 1, name: "Categories & Services", path: "/marketplace/categories", subdropdownMenu: false },
      { id: 1, name: "Categories & Services", path: "/marketplace/categorieslist", subdropdownMenu: false },
      { id: 2, name: "Pricing Rules", path: "/marketplace/pricing", subdropdownMenu: false },
      { id: 3, name: "Broadcast Rules", path: "/marketplace/broadcast", subdropdownMenu: false },
      { id: 4, name: "Cancellation Policies", path: "/marketplace/policies", subdropdownMenu: false },
    ],
  },

  {
    id: 3,
    name: "jobs",
    path: "#",
    icon: "feather-briefcase",
    dropdownMenu: [
      { id: 1, name: "All Jobs", path: "/jobs/all", subdropdownMenu: false },
      { id: 2, name: "Pending Requests", path: "/jobs/pending", subdropdownMenu: false },
      { id: 3, name: "Disputes", path: "/jobs/disputes", subdropdownMenu: false },
    ],
  },

  {
    id: 4,
    name: "chat",
    path: "#",
    icon: "feather-message-square",
    dropdownMenu: [
      { id: 1, name: "Live Chat", path: "/chat/live", subdropdownMenu: false },
    ],
  },

  {
    id: 5,
    name: "financials",
    path: "#",
    icon: "feather-dollar-sign",
    dropdownMenu: [
      { id: 1, name: "Payments", path: "/financials/payments", subdropdownMenu: false },
      { id: 2, name: "Payouts", path: "/financials/payouts", subdropdownMenu: false },
      { id: 3, name: "Coupons & Promos", path: "/financials/coupons", subdropdownMenu: false },
      { id: 4, name: "Reports", path: "/financials/reports", subdropdownMenu: false },
    ],
  },

  {
    id: 6,
    name: "content",
    path: "#",
    icon: "feather-edit",
    dropdownMenu: [
      { id: 1, name: "Banners", path: "/content/banners", subdropdownMenu: false },
      { id: 2, name: "Notifications", path: "/content/notifications", subdropdownMenu: false },
      { id: 3, name: "FAQs & Policies", path: "/content/faqs", subdropdownMenu: false },
    ],
  },

  {
    id: 7,
    name: "risk",
    path: "#",
    icon: "feather-shield",
    dropdownMenu: [
      { id: 1, name: "KYC & Verification", path: "/risk/kyc", subdropdownMenu: false },
      { id: 2, name: "Incidents", path: "/risk/incidents", subdropdownMenu: false },
      { id: 3, name: "Audit Logs", path: "/risk/audit", subdropdownMenu: false },
    ],
  },

  {
    id: 8,
    name: "analytics",
    path: "#",
    icon: "feather-bar-chart-2",
    dropdownMenu: [
      { id: 1, name: "Demand Heatmap", path: "/analytics/heatmap", subdropdownMenu: false },
      { id: 2, name: "Conversion Funnel", path: "/analytics/funnel", subdropdownMenu: false },
      { id: 3, name: "Provider Performance", path: "/analytics/providers", subdropdownMenu: false },
      { id: 4, name: "Revenue & Growth", path: "/analytics/revenue", subdropdownMenu: false },
    ],
  },

  {
    id: 9,
    name: "settings",
    path: "#",
    icon: "feather-settings",
    dropdownMenu: [
      { id: 1, name: "General", path: "/settings/general", subdropdownMenu: false },
      { id: 2, name: "Finance & Tax", path: "/settings/finance", subdropdownMenu: false },
      { id: 3, name: "Gateways", path: "/settings/gateways", subdropdownMenu: false },
      { id: 4, name: "Localization", path: "/settings/localization", subdropdownMenu: false },
    ],
  },
];
