const STORAGE_KEY = "urbanwatch_mock_db";

export const DEMO_CREDENTIALS = {
  admin: {
    email: "admin@test.com",
    password: "Admin@1234",
    role: "ADMIN",
    name: "Admin User",
    _id: "admin-1",
  },
  engineer: {
    email: "123@test.com",
    password: "123",
    role: "ENGINEER",
    name: "Demo Engineer",
    _id: "eng-1",
  },
  citizen: {
    email: "hardikag2007@gmail.com",
    password: "hardik.uw",
    role: "CITIZEN",
    name: "Hardika",
    _id: "citizen-1",
  },
};

const now = Date.now();

const initialState = {
  wards: [
    { _id: "ward-1", number: "12", name: "Central Market", area: "North Zone" },
    { _id: "ward-2", number: "18", name: "River Side", area: "East Zone" },
    { _id: "ward-3", number: "27", name: "Old Town", area: "South Zone" },
  ],
  engineers: [
    { _id: "eng-1", name: "Demo Engineer", email: "123@test.com" },
    { _id: "eng-2", name: "Neha Singh", email: "neha@urbanwatch.local" },
    { _id: "eng-3", name: "Rohan Das", email: "rohan@urbanwatch.local" },
  ],
  issues: [
    {
      _id: "issue-1",
      title: "Large pothole near bus stop",
      description: "Two-wheeler traffic is swerving around a deep pothole.",
      category: "ROAD",
      severity: 4,
      status: "IN_PROGRESS",
      priorityScore: 92,
      wardId: "ward-1",
      reportedBy: "citizen-1",
      reportedByName: "Demo Citizen",
      dueAt: new Date(now + 18 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date(now - 30 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(now - 2 * 60 * 60 * 1000).toISOString(),
      location: { type: "Point", coordinates: [77.209, 28.6139] },
      photos: [],
      upvotes: ["citizen-1"],
      assignedEngineer: {
        _id: "eng-1",
        name: "Demo Engineer",
        email: "123@test.com",
      },
      updates: [
        {
          _id: "upd-1",
          message: "Inspection completed and repair team scheduled.",
          postedByName: "Demo Engineer",
          createdAt: new Date(now - 2 * 60 * 60 * 1000).toISOString(),
        },
      ],
    },
    {
      _id: "issue-2",
      title: "Streetlight not working",
      description: "Entire lane remains dark after 8 PM.",
      category: "LIGHTING",
      severity: 3,
      status: "REPORTED",
      priorityScore: 71,
      wardId: "ward-2",
      reportedBy: "citizen-1",
      reportedByName: "Demo Citizen",
      dueAt: new Date(now + 28 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date(now - 12 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(now - 12 * 60 * 60 * 1000).toISOString(),
      location: { type: "Point", coordinates: [77.228, 28.632] },
      photos: [],
      upvotes: [],
      assignedEngineer: null,
      updates: [],
    },
    {
      _id: "issue-3",
      title: "Overflowing garbage collection point",
      description: "Waste is spreading onto the road and attracting animals.",
      category: "SANITATION",
      severity: 5,
      status: "VERIFIED",
      priorityScore: 97,
      wardId: "ward-3",
      reportedBy: "citizen-1",
      reportedByName: "Demo Citizen",
      dueAt: new Date(now + 8 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date(now - 20 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(now - 8 * 60 * 60 * 1000).toISOString(),
      location: { type: "Point", coordinates: [77.19, 28.59] },
      photos: [],
      upvotes: ["citizen-1"],
      assignedEngineer: null,
      updates: [
        {
          _id: "upd-2",
          message: "Complaint verified and queued for same-day pickup.",
          postedByName: "Admin Desk",
          createdAt: new Date(now - 8 * 60 * 60 * 1000).toISOString(),
        },
      ],
    },
  ],
  notifications: [
    {
      _id: "notif-1",
      userId: "admin-1",
      message: "3 active issues need assignment review.",
      isRead: false,
      createdAt: new Date(now - 90 * 60 * 1000).toISOString(),
    },
    {
      _id: "notif-2",
      userId: "citizen-1",
      message: "Your pothole report has moved to In Progress.",
      isRead: false,
      createdAt: new Date(now - 2 * 60 * 60 * 1000).toISOString(),
    },
    {
      _id: "notif-3",
      userId: "eng-1",
      message: "You have 1 assigned issue ready for action.",
      isRead: false,
      createdAt: new Date(now - 70 * 60 * 1000).toISOString(),
    },
  ],
  history: [
    {
      _id: "hist-1",
      issueId: "issue-1",
      issueTitle: "Large pothole near bus stop",
      engineerId: "eng-1",
      engineerEmail: "123@test.com",
      createdAt: new Date(now - 3 * 60 * 60 * 1000).toISOString(),
    },
  ],
};

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function ensureState() {
  const existing = localStorage.getItem(STORAGE_KEY);
  if (!existing) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialState));
    return clone(initialState);
  }

  try {
    return JSON.parse(existing);
  } catch {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialState));
    return clone(initialState);
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  return clone(state);
}

function createNotification(userId, message) {
  return {
    _id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    userId,
    message,
    isRead: false,
    createdAt: new Date().toISOString(),
  };
}

export function authenticateUser(email, password) {
  const account = Object.values(DEMO_CREDENTIALS).find(
    (item) => item.email.toLowerCase() === email.toLowerCase().trim(),
  );

  if (!account || account.password !== password) {
    return null;
  }

  return {
    user: {
      _id: account._id,
      name: account.name,
      email: account.email,
      role: account.role,
    },
    token: `mock-token-${account.role.toLowerCase()}`,
  };
}

export function getCitizenData(userId) {
  const state = ensureState();
  const issues = state.issues
    .filter((issue) => issue.reportedBy === userId)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const notifications = state.notifications
    .filter((item) => item.userId === userId)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  return {
    issues,
    wards: state.wards,
    notifications,
  };
}

export function getEngineerData(userId) {
  const state = ensureState();
  const issues = state.issues
    .filter((issue) => issue.assignedEngineer?._id === userId)
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

  const notifications = state.notifications
    .filter((item) => item.userId === userId)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  return {
    issues,
    notifications,
  };
}

export function createCitizenIssue(user, form) {
  const state = ensureState();
  const issue = {
    _id: `issue-${Date.now()}`,
    title: form.title.trim(),
    description: form.description.trim(),
    category: form.category,
    severity: Number(form.severity),
    status: "REPORTED",
    priorityScore: Number(form.severity) * 20,
    wardId: form.wardId || "",
    reportedBy: user._id,
    reportedByName: user.name || user.email,
    dueAt: new Date(Date.now() + 36 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    location: {
      type: "Point",
      coordinates: [Number(form.lng), Number(form.lat)],
    },
    photos: [],
    upvotes: [],
    assignedEngineer: null,
    updates: [
      {
        _id: `upd-${Date.now()}`,
        message: "Issue created and awaiting admin review.",
        postedByName: "System",
        createdAt: new Date().toISOString(),
      },
    ],
  };

  state.issues.unshift(issue);
  state.notifications.unshift(
    createNotification("admin-1", `New ${issue.category.toLowerCase()} issue reported: ${issue.title}`),
  );

  saveState(state);
  return issue;
}

export function toggleIssueUpvote(issueId, userId) {
  const state = ensureState();
  const issue = state.issues.find((item) => item._id === issueId);
  if (!issue) return null;

  const existing = issue.upvotes.indexOf(userId);
  if (existing >= 0) issue.upvotes.splice(existing, 1);
  else issue.upvotes.push(userId);

  issue.updatedAt = new Date().toISOString();
  saveState(state);
  return clone(issue);
}

export function markNotificationsRead(userId) {
  const state = ensureState();
  state.notifications = state.notifications.map((item) =>
    item.userId === userId ? { ...item, isRead: true } : item,
  );
  saveState(state);
}

export function getAdminData() {
  const state = ensureState();
  const issues = [...state.issues].sort(
    (a, b) => b.priorityScore - a.priorityScore,
  );

  const notifications = state.notifications
    .filter((item) => item.userId === "admin-1")
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const workload = state.engineers.map((engineer) => ({
    ...engineer,
    activeCount: issues.filter(
      (issue) =>
        issue.assignedEngineer?._id === engineer._id &&
        issue.status !== "RESOLVED",
    ).length,
  }));

  const byCategoryMap = issues.reduce((acc, issue) => {
    acc[issue.category] = (acc[issue.category] || 0) + 1;
    return acc;
  }, {});

  const stats = {
    total: issues.length,
    reported: issues.filter((item) => item.status === "REPORTED").length,
    inProgress: issues.filter((item) => item.status === "IN_PROGRESS").length,
    resolved: issues.filter((item) => item.status === "RESOLVED").length,
    byCategory: Object.entries(byCategoryMap).map(([label, count]) => ({
      label,
      count,
    })),
  };

  return {
    issues,
    engineers: state.engineers,
    wards: state.wards,
    notifications,
    workload,
    history: [...state.history].sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
    ),
    stats,
  };
}

export function assignIssueToEngineer(issueId, engineerId) {
  const state = ensureState();
  const issue = state.issues.find((item) => item._id === issueId);
  const engineer = state.engineers.find((item) => item._id === engineerId);

  if (!issue || !engineer) return null;

  issue.assignedEngineer = {
    _id: engineer._id,
    name: engineer.name,
    email: engineer.email,
  };

  if (issue.status === "REPORTED") {
    issue.status = "VERIFIED";
  }

  issue.updatedAt = new Date().toISOString();
  issue.updates = [
    {
      _id: `upd-${Date.now()}`,
      message: `Assigned to ${engineer.name}.`,
      postedByName: "Admin Desk",
      createdAt: new Date().toISOString(),
    },
    ...(issue.updates || []),
  ];

  state.history.unshift({
    _id: `hist-${Date.now()}`,
    issueId: issue._id,
    issueTitle: issue.title,
    engineerId: engineer._id,
    engineerEmail: engineer.email,
    createdAt: new Date().toISOString(),
  });

  state.notifications.unshift(
    createNotification("admin-1", `${issue.title} assigned to ${engineer.name}`),
  );
  state.notifications.unshift(
    createNotification(engineer._id, `New assignment: ${issue.title}`),
  );
  state.notifications.unshift(
    createNotification(
      issue.reportedBy,
      `Your issue "${issue.title}" has been assigned to ${engineer.name}.`,
    ),
  );

  saveState(state);
  return clone(issue);
}

export function autoAssignIssue(issueId) {
  const { workload } = getAdminData();
  const best = [...workload].sort((a, b) => a.activeCount - b.activeCount)[0];
  if (!best) return null;
  return assignIssueToEngineer(issueId, best._id);
}

export function updateEngineerIssueStatus(issueId, status) {
  const state = ensureState();
  const issue = state.issues.find((item) => item._id === issueId);
  if (!issue) return null;

  issue.status = status;
  issue.updatedAt = new Date().toISOString();
  issue.updates = [
    {
      _id: `upd-${Date.now()}`,
      message: `Status changed to ${status.replace("_", " ")}.`,
      postedByName: issue.assignedEngineer?.name || "Engineer",
      createdAt: new Date().toISOString(),
    },
    ...(issue.updates || []),
  ];

  state.notifications.unshift(
    createNotification("admin-1", `${issue.title} moved to ${status}.`),
  );
  state.notifications.unshift(
    createNotification(issue.reportedBy, `Your issue "${issue.title}" is now ${status}.`),
  );

  saveState(state);
  return clone(issue);
}

export function addEngineerUpdate(issueId, message, postedByName = "Engineer") {
  const state = ensureState();
  const issue = state.issues.find((item) => item._id === issueId);
  if (!issue) return null;

  const update = {
    _id: `upd-${Date.now()}`,
    message: message.trim(),
    postedByName,
    createdAt: new Date().toISOString(),
  };

  issue.updatedAt = new Date().toISOString();
  issue.updates = [update, ...(issue.updates || [])];

  state.notifications.unshift(
    createNotification("admin-1", `Engineer update posted for ${issue.title}.`),
  );
  state.notifications.unshift(
    createNotification(issue.reportedBy, `New progress update on "${issue.title}".`),
  );

  saveState(state);
  return update;
}

export function addWard(wardForm) {
  const state = ensureState();
  const ward = {
    _id: `ward-${Date.now()}`,
    number: wardForm.number.trim(),
    name: wardForm.name.trim(),
    area: wardForm.area.trim(),
  };
  state.wards.push(ward);
  saveState(state);
  return ward;
}

export function removeWard(wardId) {
  const state = ensureState();
  const inUse = state.issues.some((issue) => issue.wardId === wardId);
  if (inUse) return false;
  state.wards = state.wards.filter((ward) => ward._id !== wardId);
  saveState(state);
  return true;
}

export function resetMockData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialState));
  return clone(initialState);
}
