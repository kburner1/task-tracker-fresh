import { useEffect, useMemo, useRef, useState } from "react";
import "./styles.css";

const DEFAULT_ASSIGNEE = "Kyle";
const STORAGE_KEY = "kyle-task-tracker-local-v1";

const assigneeOptions = ["Kyle", "Andie", "Unassigned"];
const taskStatusOptions = ["Open", "Waiting", "Review", "Done"];
const projectStatusOptions = ["Design", "CA", "On Hold", "Complete"];

const initialProjects = [
  {
    id: "project-1",
    name: "Sample Project",
    number: "24018",
    architect: "Architect TBD",
    status: "Design",
  },
  {
    id: "project-2",
    name: "West Maple Apartments",
    number: "24031",
    architect: "Studio 951",
    status: "CA",
  },
  {
    id: "project-3",
    name: "South Ridge Townhomes",
    number: "24044",
    architect: "Clark Enersen",
    status: "CA",
  },
  {
    id: "project-4",
    name: "North Creek Retail",
    number: "23992",
    architect: "Architect TBD",
    status: "On Hold",
  },
  {
    id: "project-5",
    name: "Old Mill Renovation",
    number: "23871",
    architect: "HDR",
    status: "Complete",
  },
];

const initialBuildings = [
  { id: "general-1", projectId: "project-1", name: "General" },
  { id: "building-a-1", projectId: "project-1", name: "Building A" },
  { id: "building-b-1", projectId: "project-1", name: "Building B" },
  { id: "building-c-1", projectId: "project-1", name: "Building C" },

  { id: "general-2", projectId: "project-2", name: "General" },
  { id: "building-a-2", projectId: "project-2", name: "Building A" },
  { id: "building-b-2", projectId: "project-2", name: "Building B" },

  { id: "general-3", projectId: "project-3", name: "General" },
  { id: "building-a-3", projectId: "project-3", name: "Building A" },

  { id: "general-4", projectId: "project-4", name: "General" },

  { id: "general-5", projectId: "project-5", name: "General" },
];

const initialTasks = [
  {
    id: "task-1",
    projectId: "project-1",
    buildingId: "general-1",
    title: "Review owner comments and update response log",
    assignee: "Kyle",
    status: "Open",
    dueDate: "2026-06-21",
    complete: false,
    subtasks: [
      { id: "sub-1", title: "Mark comments that affect drawings", complete: false },
      { id: "sub-2", title: "Send response draft to team", complete: false },
    ],
  },
  {
    id: "task-2",
    projectId: "project-1",
    buildingId: "general-1",
    title: "Send updated sheet list to architect",
    assignee: "Kyle",
    status: "Waiting",
    dueDate: "",
    complete: false,
    subtasks: [],
  },
  {
    id: "task-3",
    projectId: "project-1",
    buildingId: "building-a-1",
    title: "Coordinate lintel revisions at storefront openings",
    assignee: "Kyle",
    status: "Open",
    dueDate: "2026-06-19",
    complete: false,
    subtasks: [
      { id: "sub-3", title: "Check updated elevations", complete: true },
      { id: "sub-4", title: "Revise lintel schedule", complete: false },
    ],
  },
  {
    id: "task-4",
    projectId: "project-1",
    buildingId: "building-a-1",
    title: "Confirm shear wall holdown locations",
    assignee: "Andie",
    status: "Review",
    dueDate: "2026-06-27",
    complete: false,
    subtasks: [],
  },
  {
    id: "task-5",
    projectId: "project-1",
    buildingId: "building-b-1",
    title: "Update roof framing notes",
    assignee: "Kyle",
    status: "Open",
    dueDate: "2026-06-25",
    complete: false,
    subtasks: [
      { id: "sub-5", title: "Verify bearing wall tags", complete: false },
      { id: "sub-6", title: "Clean up keynote conflicts", complete: false },
    ],
  },
  {
    id: "task-6",
    projectId: "project-1",
    buildingId: "building-c-1",
    title: "Backcheck stair opening dimensions",
    assignee: "Kyle",
    status: "Done",
    dueDate: "",
    complete: true,
    subtasks: [],
  },
  {
    id: "task-7",
    projectId: "project-2",
    buildingId: "general-2",
    title: "Respond to contractor RFI about beam pocket",
    assignee: "Kyle",
    status: "Open",
    dueDate: "2026-06-20",
    complete: false,
    subtasks: [],
  },
  {
    id: "task-8",
    projectId: "project-2",
    buildingId: "building-a-2",
    title: "Review steel shop drawing resubmittal",
    assignee: "Kyle",
    status: "Waiting",
    dueDate: "2026-06-22",
    complete: false,
    subtasks: [{ id: "sub-8", title: "Compare clouded changes", complete: false }],
  },
  {
    id: "task-9",
    projectId: "project-2",
    buildingId: "building-b-2",
    title: "Backcheck anchor bolt plan",
    assignee: "Andie",
    status: "Review",
    dueDate: "",
    complete: false,
    subtasks: [],
  },
  {
    id: "task-10",
    projectId: "project-3",
    buildingId: "general-3",
    title: "Update foundation note from geotech addendum",
    assignee: "Kyle",
    status: "Open",
    dueDate: "2026-06-26",
    complete: false,
    subtasks: [],
  },
  {
    id: "task-11",
    projectId: "project-3",
    buildingId: "building-a-3",
    title: "Coordinate truss bearing elevations",
    assignee: "Kyle",
    status: "Open",
    dueDate: "",
    complete: false,
    subtasks: [],
  },
  {
    id: "task-12",
    projectId: "project-4",
    buildingId: "general-4",
    title: "Waiting on revised architectural background",
    assignee: "Kyle",
    status: "Waiting",
    dueDate: "",
    complete: false,
    subtasks: [],
  },
  {
    id: "task-13",
    projectId: "project-5",
    buildingId: "general-5",
    title: "Archive final record set",
    assignee: "Kyle",
    status: "Done",
    dueDate: "",
    complete: true,
    subtasks: [],
  },
];

const initialMilestones = [
  {
    id: "milestone-1",
    projectId: "project-1",
    name: "Owner review set",
    date: "2026-06-28",
    buildingId: "all",
    complete: false,
  },
  {
    id: "milestone-2",
    projectId: "project-1",
    name: "Permit set",
    date: "2026-07-12",
    buildingId: "all",
    complete: false,
  },
  {
    id: "milestone-3",
    projectId: "project-2",
    name: "RFI response due",
    date: "2026-06-24",
    buildingId: "general-2",
    complete: false,
  },
  {
    id: "milestone-4",
    projectId: "project-3",
    name: "Foundation package",
    date: "2026-07-01",
    buildingId: "building-a-3",
    complete: false,
  },
];

function getStoredData() {
  try {
    const rawData = localStorage.getItem(STORAGE_KEY);
    if (!rawData) return null;

    const parsedData = JSON.parse(rawData);

    if (
      !Array.isArray(parsedData.projects) ||
      !Array.isArray(parsedData.buildings) ||
      !Array.isArray(parsedData.tasks)
    ) {
      return null;
    }

    return parsedData;
  } catch {
    return null;
  }
}

function formatDate(dateString) {
  if (!dateString) return "—";

  const date = new Date(`${dateString}T00:00:00`);

  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
}

function formatMilestoneDate(dateString) {
  if (!dateString) return "—";

  const date = new Date(`${dateString}T00:00:00`);

  return date.toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

function formatMonthYear(date) {
  return date.toLocaleDateString(undefined, {
    month: "long",
    year: "numeric",
  });
}

function toDateInputValue(date) {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getCalendarDays(viewDate) {
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const firstOfMonth = new Date(year, month, 1);
  const firstDayIndex = firstOfMonth.getDay();
  const startDate = new Date(year, month, 1 - firstDayIndex);

  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + index);

    return {
      value: toDateInputValue(date),
      day: date.getDate(),
      isCurrentMonth: date.getMonth() === month,
      isToday: toDateInputValue(date) === toDateInputValue(new Date()),
    };
  });
}

function createId(prefix) {
  return `${prefix}-${crypto.randomUUID()}`;
}

function getProjectStatusClass(status) {
  return status.toLowerCase().replace(/\s+/g, "-");
}

function getSortableProjectNumber(projectNumber) {
  const numericPart = Number.parseInt(String(projectNumber).replace(/\D/g, ""), 10);
  return Number.isNaN(numericPart) ? Number.MAX_SAFE_INTEGER : numericPart;
}

function sortProjectsByOpenTasksThenNumber(projects, tasks) {
  return [...projects].sort((projectA, projectB) => {
    const projectAOpenCount = tasks.filter(
      (task) => task.projectId === projectA.id && !task.complete
    ).length;

    const projectBOpenCount = tasks.filter(
      (task) => task.projectId === projectB.id && !task.complete
    ).length;

    const projectAHasOpenTasks = projectAOpenCount > 0;
    const projectBHasOpenTasks = projectBOpenCount > 0;

    if (projectAHasOpenTasks && !projectBHasOpenTasks) return -1;
    if (!projectAHasOpenTasks && projectBHasOpenTasks) return 1;

    const projectNumberDifference =
      getSortableProjectNumber(projectA.number) -
      getSortableProjectNumber(projectB.number);

    if (projectNumberDifference !== 0) return projectNumberDifference;

    return projectA.name.localeCompare(projectB.name);
  });
}

function makeStarterProject() {
  const projectId = createId("project");
  const buildingId = createId("building");

  return {
    project: {
      id: projectId,
      name: "New Project",
      number: "00000",
      architect: "",
      status: "Design",
    },
    building: {
      id: buildingId,
      projectId,
      name: "General",
    },
  };
}

export default function App() {
  const savedData = useMemo(() => getStoredData(), []);

  const [projects, setProjects] = useState(savedData?.projects ?? initialProjects);
  const [activeProjectId, setActiveProjectId] = useState(
    savedData?.activeProjectId ?? savedData?.projects?.[0]?.id ?? initialProjects[0].id
  );
  const [buildings, setBuildings] = useState(savedData?.buildings ?? initialBuildings);
  const [tasks, setTasks] = useState(savedData?.tasks ?? initialTasks);
  const [milestones, setMilestones] = useState(
    savedData?.milestones ?? initialMilestones
  );

  const [collapsedBuildings, setCollapsedBuildings] = useState({});
  const [collapsedProjectGroups, setCollapsedProjectGroups] = useState({});
  const [isProjectBrowserOpen, setIsProjectBrowserOpen] = useState(false);

  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");

  const [editingSubtaskId, setEditingSubtaskId] = useState(null);
  const [editingSubtaskTitle, setEditingSubtaskTitle] = useState("");

  const [editingProjectField, setEditingProjectField] = useState(null);
  const [editingProjectValue, setEditingProjectValue] = useState("");

  const [editingBuildingId, setEditingBuildingId] = useState(null);
  const [editingBuildingName, setEditingBuildingName] = useState("");

  const [collapsedMilestones, setCollapsedMilestones] = useState(false);
  const [editingMilestoneId, setEditingMilestoneId] = useState(null);
  const [editingMilestoneName, setEditingMilestoneName] = useState("");
  const [confirmDeleteMilestoneId, setConfirmDeleteMilestoneId] = useState(null);
  const [isAddingMilestone, setIsAddingMilestone] = useState(false);
  const [newMilestoneName, setNewMilestoneName] = useState("");
  const [newMilestoneDate, setNewMilestoneDate] = useState("");
  const [newMilestoneBuildingId, setNewMilestoneBuildingId] = useState("all");

  const [confirmDeleteProjectId, setConfirmDeleteProjectId] = useState(null);
  const [confirmDeleteBuildingId, setConfirmDeleteBuildingId] = useState(null);
  const [confirmResetData, setConfirmResetData] = useState(false);

  const [activePopup, setActivePopup] = useState(null);
  const [calendarViewDate, setCalendarViewDate] = useState(new Date());

  const [newTaskBuildingId, setNewTaskBuildingId] = useState(null);
  const [newTaskTitle, setNewTaskTitle] = useState("");

  const [isAddingProject, setIsAddingProject] = useState(false);
  const [newProjectName, setNewProjectName] = useState("");
  const [newProjectNumber, setNewProjectNumber] = useState("");
  const [newProjectArchitect, setNewProjectArchitect] = useState("");

  const [isAddingBuilding, setIsAddingBuilding] = useState(false);
  const [newBuildingName, setNewBuildingName] = useState("");

  const [showCompleted, setShowCompleted] = useState(true);

  const popupRef = useRef(null);

  const activeProject =
    projects.find((project) => project.id === activeProjectId) ?? projects[0];

  const activeProjectStatusClass = getProjectStatusClass(activeProject.status);

  const activeProjectTasks = tasks.filter(
    (task) => task.projectId === activeProject.id
  );

  const activeProjectBuildings = buildings.filter(
    (building) => building.projectId === activeProject.id
  );

  const activeProjectMilestones = milestones.filter(
    (milestone) => milestone.projectId === activeProject.id
  );

  const openMilestoneCount = activeProjectMilestones.filter(
    (milestone) => !milestone.complete
  ).length;

  const openTaskCount = activeProjectTasks.filter((task) => !task.complete).length;
  const completedTaskCount = activeProjectTasks.filter((task) => task.complete).length;

  const projectBrowserGroups = useMemo(() => {
    return projectStatusOptions.map((status) => {
      const groupProjects = projects.filter((project) => project.status === status);
      const sortedProjects = sortProjectsByOpenTasksThenNumber(groupProjects, tasks);

      return {
        status,
        statusClass: getProjectStatusClass(status),
        projects: sortedProjects,
      };
    });
  }, [projects, tasks]);

  useEffect(() => {
    const dataToStore = {
      projects,
      buildings,
      tasks,
      milestones,
      activeProjectId: activeProject.id,
      savedAt: new Date().toISOString(),
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToStore));
  }, [projects, buildings, tasks, milestones, activeProject.id]);

  useEffect(() => {
    function handlePointerDown(event) {
      if (!activePopup) return;
      if (popupRef.current?.contains(event.target)) return;

      const clickedPopupTrigger = event.target.closest("[data-popup-trigger='true']");
      if (clickedPopupTrigger) return;

      setActivePopup(null);
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setActivePopup(null);
        setConfirmDeleteProjectId(null);
        setConfirmDeleteBuildingId(null);
        setConfirmDeleteMilestoneId(null);
        setConfirmResetData(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [activePopup]);

  const groupedTasks = useMemo(() => {
    const projectBuildings = buildings.filter(
      (building) => building.projectId === activeProject.id
    );

    return projectBuildings.map((building) => {
      const allBuildingTasks = activeProjectTasks.filter(
        (task) => task.buildingId === building.id
      );

      const visibleBuildingTasks = showCompleted
        ? allBuildingTasks
        : allBuildingTasks.filter((task) => !task.complete);

      const openCount = allBuildingTasks.filter((task) => !task.complete).length;
      const completedCount = allBuildingTasks.filter((task) => task.complete).length;

      return {
        ...building,
        tasks: visibleBuildingTasks,
        openCount,
        completedCount,
      };
    });
  }, [buildings, activeProject.id, activeProjectTasks, showCompleted]);

  function resetInlineEditors() {
    setActivePopup(null);
    setEditingTaskId(null);
    setEditingTitle("");
    setEditingSubtaskId(null);
    setEditingSubtaskTitle("");
    setEditingProjectField(null);
    setEditingProjectValue("");
    setEditingBuildingId(null);
    setEditingBuildingName("");
    setEditingMilestoneId(null);
    setEditingMilestoneName("");
    setConfirmDeleteProjectId(null);
    setConfirmDeleteBuildingId(null);
    setConfirmDeleteMilestoneId(null);
    setConfirmResetData(false);
    setIsAddingMilestone(false);
    setNewMilestoneName("");
    setNewMilestoneDate("");
    setNewMilestoneBuildingId("all");
    setNewTaskBuildingId(null);
    setNewTaskTitle("");
    setIsAddingBuilding(false);
    setNewBuildingName("");
  }

  function resetSampleData() {
    localStorage.removeItem(STORAGE_KEY);
    setProjects(initialProjects);
    setBuildings(initialBuildings);
    setTasks(initialTasks);
    setMilestones(initialMilestones);
    setActiveProjectId(initialProjects[0].id);
    setCollapsedBuildings({});
    setCollapsedProjectGroups({});
    setIsAddingProject(false);
    setNewProjectName("");
    setNewProjectNumber("");
    setNewProjectArchitect("");
    resetInlineEditors();
  }

  function selectProject(projectId) {
    setActiveProjectId(projectId);
    setIsProjectBrowserOpen(false);
    resetInlineEditors();
  }

  function getProjectOpenCount(projectId) {
    return tasks.filter((task) => task.projectId === projectId && !task.complete).length;
  }

  function startAddingProject() {
    resetInlineEditors();
    setIsAddingProject(true);
    setIsProjectBrowserOpen(true);
    setNewProjectName("");
    setNewProjectNumber("");
    setNewProjectArchitect("");
  }

  function cancelAddingProject() {
    setIsAddingProject(false);
    setNewProjectName("");
    setNewProjectNumber("");
    setNewProjectArchitect("");
  }

  function saveNewProject() {
    const trimmedName = newProjectName.trim();
    const trimmedNumber = newProjectNumber.trim();
    const trimmedArchitect = newProjectArchitect.trim();

    if (!trimmedName && !trimmedNumber && !trimmedArchitect) {
      cancelAddingProject();
      return;
    }

    const newProjectId = createId("project");
    const newBuildingId = createId("building");

    const newProject = {
      id: newProjectId,
      name: trimmedName || "New Project",
      number: trimmedNumber || "00000",
      architect: trimmedArchitect || "",
      status: "Design",
    };

    const newBuilding = {
      id: newBuildingId,
      projectId: newProjectId,
      name: "General",
    };

    setProjects((current) => [...current, newProject]);
    setBuildings((current) => [...current, newBuilding]);
    setActiveProjectId(newProjectId);
    setIsAddingProject(false);
    setIsProjectBrowserOpen(false);
    setNewProjectName("");
    setNewProjectNumber("");
    setNewProjectArchitect("");
  }

  function startEditingProject(field) {
    resetInlineEditors();
    setEditingProjectField(field);
    setEditingProjectValue(activeProject[field] ?? "");
  }

  function cancelEditingProject() {
    setEditingProjectField(null);
    setEditingProjectValue("");
  }

  function saveProjectField() {
    if (!editingProjectField) {
      cancelEditingProject();
      return;
    }

    const trimmedValue = editingProjectValue.trim();

    if (editingProjectField !== "architect" && !trimmedValue) {
      cancelEditingProject();
      return;
    }

    setProjects((current) =>
      current.map((project) =>
        project.id === activeProject.id
          ? { ...project, [editingProjectField]: trimmedValue }
          : project
      )
    );

    cancelEditingProject();
  }

  function archiveProject() {
    setProjects((current) =>
      current.map((project) =>
        project.id === activeProject.id ? { ...project, status: "Complete" } : project
      )
    );

    setActivePopup(null);
    setConfirmDeleteProjectId(null);
  }

  function requestDeleteProject(projectId) {
    resetInlineEditors();
    setConfirmDeleteProjectId(projectId);
  }

  function cancelDeleteProject() {
    setConfirmDeleteProjectId(null);
  }

  function deleteProject(projectId) {
    const remainingProjects = projects.filter((project) => project.id !== projectId);

    if (remainingProjects.length === 0) {
      const starter = makeStarterProject();

      setProjects([starter.project]);
      setBuildings([starter.building]);
      setTasks([]);
      setMilestones([]);
      setActiveProjectId(starter.project.id);
      resetInlineEditors();
      return;
    }

    setProjects(remainingProjects);
    setBuildings((current) =>
      current.filter((building) => building.projectId !== projectId)
    );
    setTasks((current) => current.filter((task) => task.projectId !== projectId));
    setMilestones((current) =>
      current.filter((milestone) => milestone.projectId !== projectId)
    );
    setActiveProjectId(remainingProjects[0].id);
    resetInlineEditors();
  }

  function toggleProjectGroup(status) {
    setCollapsedProjectGroups((current) => ({
      ...current,
      [status]: !current[status],
    }));
  }

  function toggleBuilding(buildingId) {
    setCollapsedBuildings((current) => ({
      ...current,
      [buildingId]: !current[buildingId],
    }));
  }

  function startEditingBuilding(building) {
    setActivePopup(null);
    setEditingTaskId(null);
    setEditingTitle("");
    setEditingSubtaskId(null);
    setEditingSubtaskTitle("");
    setConfirmDeleteBuildingId(null);
    setEditingBuildingId(building.id);
    setEditingBuildingName(building.name);
  }

  function cancelEditingBuilding() {
    setEditingBuildingId(null);
    setEditingBuildingName("");
  }

  function saveBuildingName(buildingId) {
    const trimmedName = editingBuildingName.trim();

    if (!trimmedName) {
      cancelEditingBuilding();
      return;
    }

    setBuildings((current) =>
      current.map((building) =>
        building.id === buildingId ? { ...building, name: trimmedName } : building
      )
    );

    cancelEditingBuilding();
  }

  function requestDeleteBuilding(buildingId) {
    setActivePopup(null);
    setEditingBuildingId(null);
    setEditingBuildingName("");
    setConfirmDeleteBuildingId(buildingId);
  }

  function cancelDeleteBuilding() {
    setConfirmDeleteBuildingId(null);
  }

  function deleteBuilding(buildingId) {
    setBuildings((current) => current.filter((building) => building.id !== buildingId));
    setTasks((current) => current.filter((task) => task.buildingId !== buildingId));
    setMilestones((current) =>
      current.map((milestone) =>
        milestone.buildingId === buildingId
          ? { ...milestone, buildingId: "all" }
          : milestone
      )
    );
    setCollapsedBuildings((current) => {
      const next = { ...current };
      delete next[buildingId];
      return next;
    });
    setConfirmDeleteBuildingId(null);
  }

  function startAddingBuilding() {
    resetInlineEditors();
    setIsAddingBuilding(true);
    setNewBuildingName("");
  }

  function cancelAddingBuilding() {
    setIsAddingBuilding(false);
    setNewBuildingName("");
  }

  function saveNewBuilding() {
    const trimmedName = newBuildingName.trim();

    if (!trimmedName) {
      cancelAddingBuilding();
      return;
    }

    const newBuilding = {
      id: createId("building"),
      projectId: activeProject.id,
      name: trimmedName,
    };

    setBuildings((current) => [...current, newBuilding]);
    setIsAddingBuilding(false);
    setNewBuildingName("");
  }


  function getMilestoneBuildingName(buildingId) {
    if (buildingId === "all") return "All";
    return activeProjectBuildings.find((building) => building.id === buildingId)?.name ?? "All";
  }

  function toggleMilestoneComplete(milestoneId) {
    setMilestones((current) =>
      current.map((milestone) =>
        milestone.id === milestoneId
          ? { ...milestone, complete: !milestone.complete }
          : milestone
      )
    );
  }

  function startAddingMilestone() {
    resetInlineEditors();
    setIsAddingMilestone(true);
    setNewMilestoneName("");
    setNewMilestoneDate("");
    setNewMilestoneBuildingId("all");
  }

  function cancelAddingMilestone() {
    setIsAddingMilestone(false);
    setNewMilestoneName("");
    setNewMilestoneDate("");
    setNewMilestoneBuildingId("all");
  }

  function saveNewMilestone() {
    const trimmedName = newMilestoneName.trim();

    if (!trimmedName) {
      cancelAddingMilestone();
      return;
    }

    const newMilestone = {
      id: createId("milestone"),
      projectId: activeProject.id,
      name: trimmedName,
      date: newMilestoneDate,
      buildingId: newMilestoneBuildingId,
      complete: false,
    };

    setMilestones((current) => [...current, newMilestone]);
    cancelAddingMilestone();
  }

  function startEditingMilestone(milestone) {
    setActivePopup(null);
    setConfirmDeleteMilestoneId(null);
    setEditingMilestoneId(milestone.id);
    setEditingMilestoneName(milestone.name);
  }

  function cancelEditingMilestone() {
    setEditingMilestoneId(null);
    setEditingMilestoneName("");
  }

  function saveMilestoneName(milestoneId) {
    const trimmedName = editingMilestoneName.trim();

    if (!trimmedName) {
      cancelEditingMilestone();
      return;
    }

    setMilestones((current) =>
      current.map((milestone) =>
        milestone.id === milestoneId ? { ...milestone, name: trimmedName } : milestone
      )
    );

    cancelEditingMilestone();
  }

  function updateMilestone(milestoneId, updates) {
    setMilestones((current) =>
      current.map((milestone) =>
        milestone.id === milestoneId ? { ...milestone, ...updates } : milestone
      )
    );
  }

  function requestDeleteMilestone(milestoneId) {
    setActivePopup(null);
    setEditingMilestoneId(null);
    setEditingMilestoneName("");
    setConfirmDeleteMilestoneId(milestoneId);
  }

  function cancelDeleteMilestone() {
    setConfirmDeleteMilestoneId(null);
  }

  function deleteMilestone(milestoneId) {
    setMilestones((current) =>
      current.filter((milestone) => milestone.id !== milestoneId)
    );
    setConfirmDeleteMilestoneId(null);
  }

  function toggleTaskComplete(taskId) {
    setTasks((current) =>
      current.map((task) => {
        if (task.id !== taskId) return task;

        const nextComplete = !task.complete;

        return {
          ...task,
          complete: nextComplete,
          status: nextComplete ? "Done" : "Open",
        };
      })
    );
  }

  function toggleSubtaskComplete(taskId, subtaskId) {
    setTasks((current) =>
      current.map((task) => {
        if (task.id !== taskId) return task;

        return {
          ...task,
          subtasks: task.subtasks.map((subtask) =>
            subtask.id === subtaskId
              ? { ...subtask, complete: !subtask.complete }
              : subtask
          ),
        };
      })
    );
  }

  function startEditingTask(task) {
    setActivePopup(null);
    setEditingSubtaskId(null);
    setEditingSubtaskTitle("");
    setEditingTaskId(task.id);
    setEditingTitle(task.title);
  }

  function cancelEditingTask() {
    setEditingTaskId(null);
    setEditingTitle("");
  }

  function saveTaskTitle(taskId) {
    const trimmedTitle = editingTitle.trim();

    if (!trimmedTitle) {
      cancelEditingTask();
      return;
    }

    setTasks((current) =>
      current.map((task) =>
        task.id === taskId ? { ...task, title: trimmedTitle } : task
      )
    );

    cancelEditingTask();
  }

  function startAddingTask(buildingId) {
    setActivePopup(null);
    setEditingTaskId(null);
    setEditingTitle("");
    setEditingSubtaskId(null);
    setEditingSubtaskTitle("");
    setNewTaskBuildingId(buildingId);
    setNewTaskTitle("");
  }

  function cancelAddingTask() {
    setNewTaskBuildingId(null);
    setNewTaskTitle("");
  }

  function saveNewTask(buildingId) {
    const trimmedTitle = newTaskTitle.trim();

    if (!trimmedTitle) {
      cancelAddingTask();
      return;
    }

    const newTask = {
      id: createId("task"),
      projectId: activeProject.id,
      buildingId,
      title: trimmedTitle,
      assignee: DEFAULT_ASSIGNEE,
      status: "Open",
      dueDate: "",
      complete: false,
      subtasks: [],
    };

    setTasks((current) => [...current, newTask]);
    cancelAddingTask();
  }

  function deleteTask(taskId) {
    setTasks((current) => current.filter((task) => task.id !== taskId));
    setActivePopup(null);
  }

  function addSubtask(taskId) {
    const newSubtask = {
      id: createId("subtask"),
      title: "New subtask",
      complete: false,
    };

    setTasks((current) =>
      current.map((task) =>
        task.id === taskId
          ? { ...task, subtasks: [...task.subtasks, newSubtask] }
          : task
      )
    );

    setEditingSubtaskId(newSubtask.id);
    setEditingSubtaskTitle(newSubtask.title);
    setActivePopup(null);
  }

  function startEditingSubtask(subtask) {
    setActivePopup(null);
    setEditingTaskId(null);
    setEditingTitle("");
    setEditingSubtaskId(subtask.id);
    setEditingSubtaskTitle(subtask.title);
  }

  function cancelEditingSubtask() {
    setEditingSubtaskId(null);
    setEditingSubtaskTitle("");
  }

  function saveSubtaskTitle(taskId, subtaskId) {
    const trimmedTitle = editingSubtaskTitle.trim();

    if (!trimmedTitle) {
      deleteSubtask(taskId, subtaskId);
      return;
    }

    setTasks((current) =>
      current.map((task) => {
        if (task.id !== taskId) return task;

        return {
          ...task,
          subtasks: task.subtasks.map((subtask) =>
            subtask.id === subtaskId
              ? { ...subtask, title: trimmedTitle }
              : subtask
          ),
        };
      })
    );

    cancelEditingSubtask();
  }

  function deleteSubtask(taskId, subtaskId) {
    setTasks((current) =>
      current.map((task) => {
        if (task.id !== taskId) return task;

        return {
          ...task,
          subtasks: task.subtasks.filter((subtask) => subtask.id !== subtaskId),
        };
      })
    );

    cancelEditingSubtask();
  }

  function updateTask(taskId, updates) {
    setTasks((current) =>
      current.map((task) => {
        if (task.id !== taskId) return task;

        const nextTask = {
          ...task,
          ...updates,
        };

        if (updates.status) {
          nextTask.complete = updates.status === "Done";
        }

        return nextTask;
      })
    );
  }

  function updateProjectStatus(status) {
    setProjects((current) =>
      current.map((project) =>
        project.id === activeProject.id ? { ...project, status } : project
      )
    );

    closePopup();
  }


  function openMilestonePopup(milestoneId, type, milestoneDate = "") {
    setEditingMilestoneId(null);
    setEditingMilestoneName("");

    if (type === "milestoneDate") {
      const baseDate = milestoneDate
        ? new Date(`${milestoneDate}T00:00:00`)
        : new Date();

      setCalendarViewDate(new Date(baseDate.getFullYear(), baseDate.getMonth(), 1));
    }

    setActivePopup((current) => {
      if (current?.milestoneId === milestoneId && current?.type === type) {
        return null;
      }

      return { milestoneId, type };
    });
  }

  function openNewMilestoneDatePopup() {
    const baseDate = newMilestoneDate
      ? new Date(`${newMilestoneDate}T00:00:00`)
      : new Date();

    setCalendarViewDate(new Date(baseDate.getFullYear(), baseDate.getMonth(), 1));

    setActivePopup((current) => {
      if (current?.type === "newMilestoneDate") {
        return null;
      }

      return { type: "newMilestoneDate" };
    });
  }

  function openPopup(taskId, type, taskDueDate = "") {
    setEditingTaskId(null);
    setEditingTitle("");
    setEditingSubtaskId(null);
    setEditingSubtaskTitle("");

    if (type === "dueDate") {
      const baseDate = taskDueDate
        ? new Date(`${taskDueDate}T00:00:00`)
        : new Date();

      setCalendarViewDate(new Date(baseDate.getFullYear(), baseDate.getMonth(), 1));
    }

    setActivePopup((current) => {
      if (current?.taskId === taskId && current?.type === type) {
        return null;
      }

      return { taskId, type };
    });
  }

  function openHeaderPopup(type) {
    setActivePopup((current) => {
      if (current?.type === type && !current?.taskId) {
        return null;
      }

      return { type };
    });
  }

  function closePopup() {
    setActivePopup(null);
  }

  function isMilestonePopupOpen(milestoneId, type) {
    return activePopup?.milestoneId === milestoneId && activePopup?.type === type;
  }

  function isPopupOpen(taskId, type) {
    return activePopup?.taskId === taskId && activePopup?.type === type;
  }

  function isHeaderPopupOpen(type) {
    return activePopup?.type === type && !activePopup?.taskId;
  }

  function taskHasActivePopup(taskId) {
    return activePopup?.taskId === taskId;
  }

  function moveCalendarMonth(direction) {
    setCalendarViewDate((current) => {
      const nextDate = new Date(current);
      nextDate.setMonth(current.getMonth() + direction);

      return new Date(nextDate.getFullYear(), nextDate.getMonth(), 1);
    });
  }

  return (
    <main className="app-shell">
      <aside className={`project-browser ${isProjectBrowserOpen ? "open" : ""}`}>
        <div className="browser-header">
          <div>
            <p className="browser-eyebrow">Projects</p>
            <p className="mobile-active-project">{activeProject.name}</p>
          </div>

          <div className="browser-header-actions">
            <button
              className="browser-add-button"
              type="button"
              onClick={startAddingProject}
            >
              + Project
            </button>

            <span className="browser-count">{projects.length}</span>

            <button
              className="browser-toggle"
              type="button"
              onClick={() => setIsProjectBrowserOpen((current) => !current)}
            >
              {isProjectBrowserOpen ? "Hide" : "Browse"}
            </button>
          </div>
        </div>

        {isAddingProject && (
          <div className="new-project-form">
            <input
              className="new-project-input"
              value={newProjectNumber}
              autoFocus
              placeholder="Project #"
              onChange={(event) => setNewProjectNumber(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") saveNewProject();
                if (event.key === "Escape") cancelAddingProject();
              }}
            />

            <input
              className="new-project-input"
              value={newProjectName}
              placeholder="Project name"
              onChange={(event) => setNewProjectName(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") saveNewProject();
                if (event.key === "Escape") cancelAddingProject();
              }}
            />

            <input
              className="new-project-input"
              value={newProjectArchitect}
              placeholder="Architect"
              onChange={(event) => setNewProjectArchitect(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") saveNewProject();
                if (event.key === "Escape") cancelAddingProject();
              }}
            />

            <div className="new-project-actions">
              <button
                className="new-project-action primary"
                type="button"
                onClick={saveNewProject}
              >
                Add
              </button>

              <button
                className="new-project-action"
                type="button"
                onClick={cancelAddingProject}
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        <div className="browser-groups">
          {projectBrowserGroups.map((group) => {
            const isCollapsed = collapsedProjectGroups[group.status];

            return (
              <section className="browser-group" key={group.status}>
                <button
                  className={`browser-group-header browser-group-${group.statusClass}`}
                  type="button"
                  onClick={() => toggleProjectGroup(group.status)}
                >
                  <span className="browser-group-title">
                    <span
                      className={`browser-group-chevron ${
                        isCollapsed ? "collapsed" : ""
                      }`}
                    >
                      ▾
                    </span>
                    <span>{group.status}</span>
                  </span>

                  <span className="browser-group-count">{group.projects.length}</span>
                </button>

                {!isCollapsed && (
                  <div className="browser-project-list">
                    {group.projects.length === 0 && (
                      <div className="browser-empty">No projects</div>
                    )}

                    {group.projects.map((project) => {
                      const statusClass = getProjectStatusClass(project.status);
                      const openCount = getProjectOpenCount(project.id);

                      return (
                        <button
                          className={`browser-project ${
                            project.id === activeProject.id ? "selected" : ""
                          } browser-project-${statusClass}`}
                          type="button"
                          key={project.id}
                          onClick={() => selectProject(project.id)}
                        >
                          <span className="browser-project-main">
                            <span className="browser-project-name">
                              {project.name}
                            </span>
                            <span className="browser-project-number">
                              #{project.number}
                            </span>
                          </span>

                          <span className="browser-project-count">{openCount}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </section>
            );
          })}
        </div>

        <div className="browser-footer">
          {confirmResetData ? (
            <span className="inline-confirm reset-confirm">
              <span>Delete all saved local data?</span>
              <button
                className="confirm-delete-button"
                type="button"
                onClick={resetSampleData}
              >
                Wipe data
              </button>
              <button
                className="confirm-cancel-button"
                type="button"
                onClick={() => setConfirmResetData(false)}
              >
                Cancel
              </button>
            </span>
          ) : (
            <button
              className="reset-data-button"
              type="button"
              onClick={() => setConfirmResetData(true)}
            >
              DANGER: Reset all local data
            </button>
          )}
        </div>
      </aside>

      <section className="project-panel">
        <header className="project-header">
          <div className="project-title-block">
            {editingProjectField === "name" ? (
              <input
                className={`project-title-input project-title-${activeProjectStatusClass}`}
                value={editingProjectValue}
                autoFocus
                onChange={(event) => setEditingProjectValue(event.target.value)}
                onBlur={saveProjectField}
                onKeyDown={(event) => {
                  if (event.key === "Enter") saveProjectField();
                  if (event.key === "Escape") cancelEditingProject();
                }}
              />
            ) : (
              <button
                className={`project-title project-title-button project-title-${activeProjectStatusClass}`}
                type="button"
                onClick={() => startEditingProject("name")}
              >
                {activeProject.name}
              </button>
            )}

            {editingProjectField === "number" ? (
              <input
                className="project-number-input"
                value={editingProjectValue}
                autoFocus
                onChange={(event) => setEditingProjectValue(event.target.value)}
                onBlur={saveProjectField}
                onKeyDown={(event) => {
                  if (event.key === "Enter") saveProjectField();
                  if (event.key === "Escape") cancelEditingProject();
                }}
              />
            ) : (
              <button
                className="project-meta project-meta-button"
                type="button"
                onClick={() => startEditingProject("number")}
              >
                Project #{activeProject.number}
              </button>
            )}

            {editingProjectField === "architect" ? (
              <input
                className="project-number-input"
                value={editingProjectValue}
                autoFocus
                placeholder="Architect"
                onChange={(event) => setEditingProjectValue(event.target.value)}
                onBlur={saveProjectField}
                onKeyDown={(event) => {
                  if (event.key === "Enter") saveProjectField();
                  if (event.key === "Escape") cancelEditingProject();
                }}
              />
            ) : (
              <button
                className="project-meta project-meta-button"
                type="button"
                onClick={() => startEditingProject("architect")}
              >
                Architect: {activeProject.architect || "—"}
              </button>
            )}
          </div>

          <div className="header-summary">
            <span className="header-popup-wrap">
              <button
                className={`project-status-pill project-status-${activeProjectStatusClass}`}
                type="button"
                data-popup-trigger="true"
                onClick={() => openHeaderPopup("projectStatus")}
              >
                {activeProject.status}
              </button>

              {isHeaderPopupOpen("projectStatus") && (
                <div className="tag-popup project-status-popup" ref={popupRef}>
                  <p className="popup-label">Project status</p>

                  {projectStatusOptions.map((status) => (
                    <button
                      className={`popup-option ${
                        activeProject.status === status ? "selected" : ""
                      }`}
                      type="button"
                      key={status}
                      onClick={() => updateProjectStatus(status)}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              )}
            </span>

            <span>{openTaskCount} open</span>

            <span className="header-popup-wrap">
              <button
                className={`summary-pill-button ${showCompleted ? "is-active" : ""}`}
                type="button"
                data-popup-trigger="true"
                onClick={() => openHeaderPopup("completedVisibility")}
              >
                {completedTaskCount} done
              </button>

              {isHeaderPopupOpen("completedVisibility") && (
                <div className="tag-popup header-filter-popup" ref={popupRef}>
                  <p className="popup-label">Completed tasks</p>

                  <button
                    className={`popup-option ${showCompleted ? "selected" : ""}`}
                    type="button"
                    onClick={() => {
                      setShowCompleted(true);
                      closePopup();
                    }}
                  >
                    Show completed
                  </button>

                  <button
                    className={`popup-option ${!showCompleted ? "selected" : ""}`}
                    type="button"
                    onClick={() => {
                      setShowCompleted(false);
                      closePopup();
                    }}
                  >
                    Hide completed
                  </button>
                </div>
              )}
            </span>

            <button className="archive-pill" type="button" onClick={archiveProject}>
              Archive
            </button>

            {confirmDeleteProjectId === activeProject.id ? (
              <span className="inline-confirm project-confirm">
                <span>Delete project?</span>
                <button
                  className="confirm-delete-button"
                  type="button"
                  onClick={() => deleteProject(activeProject.id)}
                >
                  Delete
                </button>
                <button
                  className="confirm-cancel-button"
                  type="button"
                  onClick={cancelDeleteProject}
                >
                  Cancel
                </button>
              </span>
            ) : (
              <button
                className="delete-pill"
                type="button"
                onClick={() => requestDeleteProject(activeProject.id)}
              >
                Delete
              </button>
            )}
          </div>
        </header>


        <section className="milestone-panel">
          <div className="milestone-header">
            <button
              className="milestone-title-button"
              type="button"
              onClick={() => setCollapsedMilestones((current) => !current)}
            >
              <span className={`milestone-chevron ${collapsedMilestones ? "collapsed" : ""}`}>
                ▾
              </span>
              <span>Milestones</span>
            </button>

            <div className="milestone-header-actions">
              <span className="milestone-count">{openMilestoneCount} open</span>
              <button
                className="milestone-add-button"
                type="button"
                onClick={startAddingMilestone}
              >
                + Milestone
              </button>
            </div>
          </div>

          {!collapsedMilestones && (
            <div className="milestone-list">
              {activeProjectMilestones.length === 0 && !isAddingMilestone && (
                <div className="empty-milestones">No milestones yet.</div>
              )}

              {activeProjectMilestones.map((milestone) => {
                const isEditingMilestone = editingMilestoneId === milestone.id;
                const isConfirmingDeleteMilestone =
                  confirmDeleteMilestoneId === milestone.id;
                const calendarDays = getCalendarDays(calendarViewDate);

                return (
                  <div className="milestone-row" key={milestone.id}>
                    <div className="milestone-main">
                      <span className="milestone-label-wrap">
                        {isEditingMilestone ? (
                          <input
                            className="milestone-name-input"
                            value={editingMilestoneName}
                            autoFocus
                            onChange={(event) =>
                              setEditingMilestoneName(event.target.value)
                            }
                            onBlur={() => saveMilestoneName(milestone.id)}
                            onKeyDown={(event) => {
                              if (event.key === "Enter") {
                                saveMilestoneName(milestone.id);
                              }

                              if (event.key === "Escape") {
                                cancelEditingMilestone();
                              }
                            }}
                          />
                        ) : (
                          <button
                            className="milestone-name-button"
                            type="button"
                            onClick={() => startEditingMilestone(milestone)}
                          >
                            {milestone.name}
                          </button>
                        )}
                        <span className="milestone-label-separator">:</span>
                      </span>

                      <div className="milestone-tags">
                        <span className="popup-wrap">
                          <button
                            className="milestone-date-button"
                            type="button"
                            data-popup-trigger="true"
                            onClick={() =>
                              openMilestonePopup(
                                milestone.id,
                                "milestoneDate",
                                milestone.date
                              )
                            }
                          >
                            {formatMilestoneDate(milestone.date)}
                          </button>

                          {isMilestonePopupOpen(
                            milestone.id,
                            "milestoneDate"
                          ) && (
                            <div
                              className="tag-popup calendar-popup"
                              ref={popupRef}
                            >
                              <div className="calendar-header">
                                <button
                                  className="calendar-nav"
                                  type="button"
                                  onClick={() => moveCalendarMonth(-1)}
                                >
                                  ‹
                                </button>

                                <span className="calendar-month">
                                  {formatMonthYear(calendarViewDate)}
                                </span>

                                <button
                                  className="calendar-nav"
                                  type="button"
                                  onClick={() => moveCalendarMonth(1)}
                                >
                                  ›
                                </button>
                              </div>

                              <div className="calendar-weekdays">
                                <span>Su</span>
                                <span>Mo</span>
                                <span>Tu</span>
                                <span>We</span>
                                <span>Th</span>
                                <span>Fr</span>
                                <span>Sa</span>
                              </div>

                              <div className="calendar-grid">
                                {calendarDays.map((day) => (
                                  <button
                                    className={`calendar-day ${
                                      !day.isCurrentMonth ? "outside-month" : ""
                                    } ${day.isToday ? "today" : ""} ${
                                      milestone.date === day.value
                                        ? "selected"
                                        : ""
                                    }`}
                                    type="button"
                                    key={day.value}
                                    onClick={() => {
                                      updateMilestone(milestone.id, {
                                        date: day.value,
                                      });
                                      closePopup();
                                    }}
                                  >
                                    {day.day}
                                  </button>
                                ))}
                              </div>

                              <div className="date-actions">
                                <button
                                  className="popup-mini-button"
                                  type="button"
                                  onClick={() => {
                                    updateMilestone(milestone.id, {
                                      date: "",
                                    });
                                    closePopup();
                                  }}
                                >
                                  None
                                </button>

                                <button
                                  className="popup-mini-button primary"
                                  type="button"
                                  onClick={() => {
                                    const today = toDateInputValue(new Date());
                                    updateMilestone(milestone.id, {
                                      date: today,
                                    });
                                    closePopup();
                                  }}
                                >
                                  Today
                                </button>
                              </div>
                            </div>
                          )}
                        </span>

                        <span className="popup-wrap">
                          <button
                            className="tag milestone-building-tag"
                            type="button"
                            data-popup-trigger="true"
                            onClick={() =>
                              openMilestonePopup(milestone.id, "milestoneBuilding")
                            }
                          >
                            {getMilestoneBuildingName(milestone.buildingId)}
                          </button>

                          {isMilestonePopupOpen(
                            milestone.id,
                            "milestoneBuilding"
                          ) && (
                            <div className="tag-popup" ref={popupRef}>
                              <p className="popup-label">Building</p>

                              <button
                                className={`popup-option ${
                                  milestone.buildingId === "all" ? "selected" : ""
                                }`}
                                type="button"
                                onClick={() => {
                                  updateMilestone(milestone.id, {
                                    buildingId: "all",
                                  });
                                  closePopup();
                                }}
                              >
                                All
                              </button>

                              {activeProjectBuildings.map((building) => (
                                <button
                                  className={`popup-option ${
                                    milestone.buildingId === building.id
                                      ? "selected"
                                      : ""
                                  }`}
                                  type="button"
                                  key={building.id}
                                  onClick={() => {
                                    updateMilestone(milestone.id, {
                                      buildingId: building.id,
                                    });
                                    closePopup();
                                  }}
                                >
                                  {building.name}
                                </button>
                              ))}
                            </div>
                          )}
                        </span>
                      </div>
                    </div>

                    <div className="milestone-actions">
                      {isConfirmingDeleteMilestone ? (
                        <span className="inline-confirm milestone-confirm">
                          <span>Delete?</span>
                          <button
                            className="confirm-delete-button"
                            type="button"
                            onClick={() => deleteMilestone(milestone.id)}
                          >
                            Yes
                          </button>
                          <button
                            className="confirm-cancel-button"
                            type="button"
                            onClick={cancelDeleteMilestone}
                          >
                            No
                          </button>
                        </span>
                      ) : (
                        <button
                          className="milestone-delete-button"
                          type="button"
                          onClick={() => requestDeleteMilestone(milestone.id)}
                        >
                          ×
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}

              {isAddingMilestone && (
                <div className="new-milestone-row">
                  <input
                    className="new-milestone-input"
                    value={newMilestoneName}
                    autoFocus
                    placeholder="Milestone name..."
                    onChange={(event) => setNewMilestoneName(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") saveNewMilestone();
                      if (event.key === "Escape") cancelAddingMilestone();
                    }}
                  />

                  <span className="popup-wrap new-milestone-date-wrap">
                    <button
                      className="new-milestone-date-button"
                      type="button"
                      data-popup-trigger="true"
                      onClick={openNewMilestoneDatePopup}
                    >
                      {formatMilestoneDate(newMilestoneDate)}
                    </button>

                    {isHeaderPopupOpen("newMilestoneDate") && (
                      <div className="tag-popup calendar-popup" ref={popupRef}>
                        <div className="calendar-header">
                          <button
                            className="calendar-nav"
                            type="button"
                            onClick={() => moveCalendarMonth(-1)}
                          >
                            ‹
                          </button>

                          <span className="calendar-month">
                            {formatMonthYear(calendarViewDate)}
                          </span>

                          <button
                            className="calendar-nav"
                            type="button"
                            onClick={() => moveCalendarMonth(1)}
                          >
                            ›
                          </button>
                        </div>

                        <div className="calendar-weekdays">
                          <span>Su</span>
                          <span>Mo</span>
                          <span>Tu</span>
                          <span>We</span>
                          <span>Th</span>
                          <span>Fr</span>
                          <span>Sa</span>
                        </div>

                        <div className="calendar-grid">
                          {getCalendarDays(calendarViewDate).map((day) => (
                            <button
                              className={`calendar-day ${
                                !day.isCurrentMonth ? "outside-month" : ""
                              } ${day.isToday ? "today" : ""} ${
                                newMilestoneDate === day.value ? "selected" : ""
                              }`}
                              type="button"
                              key={day.value}
                              onClick={() => {
                                setNewMilestoneDate(day.value);
                                closePopup();
                              }}
                            >
                              {day.day}
                            </button>
                          ))}
                        </div>

                        <div className="date-actions">
                          <button
                            className="popup-mini-button"
                            type="button"
                            onClick={() => {
                              setNewMilestoneDate("");
                              closePopup();
                            }}
                          >
                            None
                          </button>

                          <button
                            className="popup-mini-button primary"
                            type="button"
                            onClick={() => {
                              setNewMilestoneDate(toDateInputValue(new Date()));
                              closePopup();
                            }}
                          >
                            Today
                          </button>
                        </div>
                      </div>
                    )}
                  </span>

                  <select
                    className="new-milestone-select"
                    value={newMilestoneBuildingId}
                    onChange={(event) =>
                      setNewMilestoneBuildingId(event.target.value)
                    }
                  >
                    <option value="all">All</option>
                    {activeProjectBuildings.map((building) => (
                      <option value={building.id} key={building.id}>
                        {building.name}
                      </option>
                    ))}
                  </select>

                  <div className="new-milestone-actions">
                    <button
                      className="new-milestone-action primary"
                      type="button"
                      onClick={saveNewMilestone}
                    >
                      Add
                    </button>

                    <button
                      className="new-milestone-action"
                      type="button"
                      onClick={cancelAddingMilestone}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>

        <div className="building-list">
          {groupedTasks.map((building) => {
            const isCollapsed = collapsedBuildings[building.id];
            const isEditingBuilding = editingBuildingId === building.id;
            const isConfirmingDeleteBuilding = confirmDeleteBuildingId === building.id;

            return (
              <section className="building-section" key={building.id}>
                <div className="building-header">
                  <span className="building-title-wrap">
                    <button
                      className={`chevron-button chevron ${
                        isCollapsed ? "collapsed" : ""
                      }`}
                      type="button"
                      onClick={() => toggleBuilding(building.id)}
                    >
                      ▾
                    </button>

                    {isEditingBuilding ? (
                      <input
                        className="building-title-input"
                        value={editingBuildingName}
                        autoFocus
                        onChange={(event) =>
                          setEditingBuildingName(event.target.value)
                        }
                        onBlur={() => saveBuildingName(building.id)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter") saveBuildingName(building.id);
                          if (event.key === "Escape") cancelEditingBuilding();
                        }}
                      />
                    ) : (
                      <button
                        className="building-title building-title-button"
                        type="button"
                        onClick={() => startEditingBuilding(building)}
                      >
                        {building.name}
                      </button>
                    )}
                  </span>

                  <span className="building-header-actions">
                    <span className="building-count">{building.openCount} open</span>

                    {isConfirmingDeleteBuilding ? (
                      <span className="inline-confirm building-confirm">
                        <span>Delete?</span>
                        <button
                          className="confirm-delete-button"
                          type="button"
                          onClick={() => deleteBuilding(building.id)}
                        >
                          Yes
                        </button>
                        <button
                          className="confirm-cancel-button"
                          type="button"
                          onClick={cancelDeleteBuilding}
                        >
                          No
                        </button>
                      </span>
                    ) : (
                      <button
                        className="building-delete-button"
                        type="button"
                        onClick={() => requestDeleteBuilding(building.id)}
                      >
                        ×
                      </button>
                    )}
                  </span>
                </div>

                {!isCollapsed && (
                  <div className="task-list">
                    {building.tasks.length === 0 && (
                      <div className="empty-building">
                        {building.completedCount > 0 && !showCompleted
                          ? "Completed tasks hidden."
                          : "No tasks yet."}
                      </div>
                    )}

                    {building.tasks.map((task) => {
                      const isEditing = editingTaskId === task.id;
                      const calendarDays = getCalendarDays(calendarViewDate);

                      return (
                        <article
                          className={`task-row ${
                            task.complete ? "is-complete" : ""
                          } ${taskHasActivePopup(task.id) ? "popup-active" : ""}`}
                          key={task.id}
                        >
                          <div className="task-main-line">
                            <button
                              className={`check-button ${
                                task.complete ? "checked" : ""
                              }`}
                              type="button"
                              onClick={() => toggleTaskComplete(task.id)}
                            >
                              {task.complete ? "×" : ""}
                            </button>

                            <div className="task-content">
                              <div className="task-title-line">
                                {isEditing ? (
                                  <input
                                    className="task-title-input"
                                    value={editingTitle}
                                    autoFocus
                                    onChange={(event) =>
                                      setEditingTitle(event.target.value)
                                    }
                                    onBlur={() => saveTaskTitle(task.id)}
                                    onKeyDown={(event) => {
                                      if (event.key === "Enter") {
                                        saveTaskTitle(task.id);
                                      }

                                      if (event.key === "Escape") {
                                        cancelEditingTask();
                                      }
                                    }}
                                  />
                                ) : (
                                  <button
                                    className="task-title-button"
                                    type="button"
                                    onClick={() => startEditingTask(task)}
                                  >
                                    {task.title}
                                  </button>
                                )}

                                <div className="task-tags">
                                  <span className="popup-wrap">
                                    <button
                                      className="tag assignee-tag"
                                      type="button"
                                      data-popup-trigger="true"
                                      onClick={() => openPopup(task.id, "assignee")}
                                    >
                                      {task.assignee}
                                    </button>

                                    {isPopupOpen(task.id, "assignee") && (
                                      <div className="tag-popup" ref={popupRef}>
                                        <p className="popup-label">Assignee</p>

                                        {assigneeOptions.map((assignee) => (
                                          <button
                                            className={`popup-option ${
                                              task.assignee === assignee
                                                ? "selected"
                                                : ""
                                            }`}
                                            type="button"
                                            key={assignee}
                                            onClick={() => {
                                              updateTask(task.id, { assignee });
                                              closePopup();
                                            }}
                                          >
                                            {assignee}
                                          </button>
                                        ))}
                                      </div>
                                    )}
                                  </span>

                                  <span className="popup-wrap">
                                    <button
                                      className={`tag status-tag status-${task.status.toLowerCase()}`}
                                      type="button"
                                      data-popup-trigger="true"
                                      onClick={() => openPopup(task.id, "status")}
                                    >
                                      {task.status}
                                    </button>

                                    {isPopupOpen(task.id, "status") && (
                                      <div className="tag-popup" ref={popupRef}>
                                        <p className="popup-label">Status</p>

                                        {taskStatusOptions.map((status) => (
                                          <button
                                            className={`popup-option ${
                                              task.status === status ? "selected" : ""
                                            }`}
                                            type="button"
                                            key={status}
                                            onClick={() => {
                                              updateTask(task.id, { status });
                                              closePopup();
                                            }}
                                          >
                                            {status}
                                          </button>
                                        ))}
                                      </div>
                                    )}
                                  </span>

                                  <span className="popup-wrap">
                                    <button
                                      className="due-date due-date-button"
                                      type="button"
                                      data-popup-trigger="true"
                                      onClick={() =>
                                        openPopup(task.id, "dueDate", task.dueDate)
                                      }
                                    >
                                      {formatDate(task.dueDate)}
                                    </button>

                                    {isPopupOpen(task.id, "dueDate") && (
                                      <div
                                        className="tag-popup calendar-popup"
                                        ref={popupRef}
                                      >
                                        <div className="calendar-header">
                                          <button
                                            className="calendar-nav"
                                            type="button"
                                            onClick={() => moveCalendarMonth(-1)}
                                          >
                                            ‹
                                          </button>

                                          <span className="calendar-month">
                                            {formatMonthYear(calendarViewDate)}
                                          </span>

                                          <button
                                            className="calendar-nav"
                                            type="button"
                                            onClick={() => moveCalendarMonth(1)}
                                          >
                                            ›
                                          </button>
                                        </div>

                                        <div className="calendar-weekdays">
                                          <span>Su</span>
                                          <span>Mo</span>
                                          <span>Tu</span>
                                          <span>We</span>
                                          <span>Th</span>
                                          <span>Fr</span>
                                          <span>Sa</span>
                                        </div>

                                        <div className="calendar-grid">
                                          {calendarDays.map((day) => (
                                            <button
                                              className={`calendar-day ${
                                                !day.isCurrentMonth
                                                  ? "outside-month"
                                                  : ""
                                              } ${day.isToday ? "today" : ""} ${
                                                task.dueDate === day.value
                                                  ? "selected"
                                                  : ""
                                              }`}
                                              type="button"
                                              key={day.value}
                                              onClick={() => {
                                                updateTask(task.id, {
                                                  dueDate: day.value,
                                                });
                                                closePopup();
                                              }}
                                            >
                                              {day.day}
                                            </button>
                                          ))}
                                        </div>

                                        <div className="date-actions">
                                          <button
                                            className="popup-mini-button"
                                            type="button"
                                            onClick={() => {
                                              updateTask(task.id, {
                                                dueDate: "",
                                              });
                                              closePopup();
                                            }}
                                          >
                                            None
                                          </button>

                                          <button
                                            className="popup-mini-button primary"
                                            type="button"
                                            onClick={() => {
                                              const today = toDateInputValue(new Date());
                                              updateTask(task.id, {
                                                dueDate: today,
                                              });
                                              closePopup();
                                            }}
                                          >
                                            Today
                                          </button>
                                        </div>
                                      </div>
                                    )}
                                  </span>
                                </div>
                              </div>

                              {task.subtasks.length > 0 && (
                                <div className="subtask-list">
                                  {task.subtasks.map((subtask) => {
                                    const isEditingSubtask =
                                      editingSubtaskId === subtask.id;

                                    return (
                                      <div
                                        className={`subtask-row ${
                                          subtask.complete ? "is-complete" : ""
                                        }`}
                                        key={subtask.id}
                                      >
                                        <button
                                          className={`subtask-check ${
                                            subtask.complete ? "checked" : ""
                                          }`}
                                          type="button"
                                          onClick={() =>
                                            toggleSubtaskComplete(task.id, subtask.id)
                                          }
                                        >
                                          {subtask.complete ? "×" : ""}
                                        </button>

                                        {isEditingSubtask ? (
                                          <input
                                            className="subtask-title-input"
                                            value={editingSubtaskTitle}
                                            autoFocus
                                            onChange={(event) =>
                                              setEditingSubtaskTitle(
                                                event.target.value
                                              )
                                            }
                                            onBlur={() =>
                                              saveSubtaskTitle(task.id, subtask.id)
                                            }
                                            onKeyDown={(event) => {
                                              if (event.key === "Enter") {
                                                saveSubtaskTitle(task.id, subtask.id);
                                              }

                                              if (event.key === "Escape") {
                                                cancelEditingSubtask();
                                              }
                                            }}
                                          />
                                        ) : (
                                          <button
                                            className="subtask-title-button"
                                            type="button"
                                            onClick={() =>
                                              startEditingSubtask(subtask)
                                            }
                                          >
                                            {subtask.title}
                                          </button>
                                        )}

                                        <button
                                          className="subtask-delete"
                                          type="button"
                                          onClick={() =>
                                            deleteSubtask(task.id, subtask.id)
                                          }
                                        >
                                          ×
                                        </button>
                                      </div>
                                    );
                                  })}
                                </div>
                              )}
                            </div>

                            <div className="task-actions">
                              <button
                                className="small-action"
                                type="button"
                                onClick={() => addSubtask(task.id)}
                              >
                                + Sub
                              </button>

                              <button
                                className="task-delete"
                                type="button"
                                onClick={() => deleteTask(task.id)}
                              >
                                ×
                              </button>
                            </div>
                          </div>
                        </article>
                      );
                    })}

                    {newTaskBuildingId === building.id ? (
                      <div className="new-task-row">
                        <div className="new-task-spacer" />

                        <input
                          className="new-task-input"
                          value={newTaskTitle}
                          autoFocus
                          placeholder="Type task name..."
                          onChange={(event) => setNewTaskTitle(event.target.value)}
                          onKeyDown={(event) => {
                            if (event.key === "Enter") saveNewTask(building.id);
                            if (event.key === "Escape") cancelAddingTask();
                          }}
                        />

                        <div className="new-task-actions">
                          <button
                            className="new-task-action primary"
                            type="button"
                            onClick={() => saveNewTask(building.id)}
                          >
                            Add
                          </button>

                          <button
                            className="new-task-action"
                            type="button"
                            onClick={cancelAddingTask}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        className="add-task-button"
                        type="button"
                        onClick={() => startAddingTask(building.id)}
                      >
                        + Add task
                      </button>
                    )}
                  </div>
                )}
              </section>
            );
          })}

          {isAddingBuilding ? (
            <div className="new-building-row">
              <input
                className="new-building-input"
                value={newBuildingName}
                autoFocus
                placeholder="Building name..."
                onChange={(event) => setNewBuildingName(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") saveNewBuilding();
                  if (event.key === "Escape") cancelAddingBuilding();
                }}
              />

              <div className="new-building-actions">
                <button
                  className="new-building-action primary"
                  type="button"
                  onClick={saveNewBuilding}
                >
                  Add
                </button>

                <button
                  className="new-building-action"
                  type="button"
                  onClick={cancelAddingBuilding}
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              className="add-building-button"
              type="button"
              onClick={startAddingBuilding}
            >
              + Add building
            </button>
          )}
        </div>
      </section>
    </main>
  );
}
