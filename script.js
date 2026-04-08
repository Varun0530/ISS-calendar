const layout = document.getElementById("layoutRoot");
const menuToggle = document.getElementById("menuToggle");
const overlay = document.getElementById("overlay");
const teamsItem = document.getElementById("teamsItem");
const teamsToggle = document.getElementById("teamsToggle");
const issToggle = document.getElementById("issToggle");
const issPanel = document.getElementById("issPanel");
const statusItem = document.getElementById("statusItem");
const statusToggle = document.getElementById("statusToggle");
const statusLegendList = document.getElementById("statusLegendList");
const employeeName = document.getElementById("employeeName");
const employeeMeta = document.getElementById("employeeMeta");
const monthLabel = document.getElementById("monthLabel");
const calendarArea = document.querySelector(".calendar-area");
const dayCells = document.querySelectorAll(".day.in-month");
const teamOptions = document.querySelectorAll(".team-option");
const shiftSelect = document.getElementById("shiftSelect");
const dateStatusDropdown = document.getElementById("dateStatusDropdown");
const selectedDateLabel = document.getElementById("selectedDateLabel");
const closeDateDropdownBtn = document.getElementById("closeDateDropdown");
const dateStatusSearch = document.getElementById("dateStatusSearch");
const dateStatusOptions = document.getElementById("dateStatusOptions");
const profileTrigger = document.getElementById("profileTrigger");
const profilePopupBackdrop = document.getElementById("profilePopupBackdrop");
const profilePopupPanel = document.getElementById("profilePopupPanel");
const profilePopupClose = document.getElementById("profilePopupClose");
const popupName = document.getElementById("popupName");
const popupManager = document.getElementById("popupManager");
const popupUserId = document.getElementById("popupUserId");
const popupLocation = document.getElementById("popupLocation");
const popupShift = document.getElementById("popupShift");

const mobileBreakpoint = window.matchMedia("(max-width: 980px)");
const employees = {
  pragati: { name: "Pragati Nemade", meta: "M | Morning", manager: "Rajesh Kumar", userId: "TP-00127", location: "Chakan", shift: "Morning", highlights: [2, 8, 15, 18, 23] },
  abhishek: { name: "Abhishek Bhera", meta: "M | General", manager: "Amit Sharma", userId: "TP-00111", location: "Pune", shift: "General", highlights: [4, 9, 13, 22, 29] },
  kiran: { name: "Kiran Shetty", meta: "M | Evening", manager: "Neha Patil", userId: "TP-00138", location: "Mumbai", shift: "Evening", highlights: [1, 6, 12, 19, 27] },
  sneha: { name: "Sneha Kulkarni", meta: "M | Morning", manager: "Rakesh Singh", userId: "TP-00145", location: "Chakan", shift: "Morning", highlights: [3, 10, 14, 21, 30] },
  rahul: { name: "Rahul Patil", meta: "M | Night", manager: "Priya Mehta", userId: "TP-00156", location: "Pune", shift: "Night", highlights: [5, 11, 16, 20, 28] }
};
const statusCodes = [
  { code: "H", label: "Holiday (Bank / Public)", bg: "#f2e05f", border: "#d4be35", text: "#4a3f05" },
  { code: "K", label: "Comp Off", bg: "#f8c66d", border: "#d7a24f", text: "#5a3708" },
  { code: "T", label: "Training", bg: "#80d76b", border: "#62b44a", text: "#1f4f18" },
  { code: "BM", label: "Backup Monitoring", bg: "#6fd8cf", border: "#4db4ad", text: "#124946" },
  { code: "BT", label: "Business Trip", bg: "#60c4e3", border: "#449dc0", text: "#123d53" },
  { code: "CP", label: "Chair Person", bg: "#f2a569", border: "#cd7f4c", text: "#5c3012" },
  { code: "DP", label: "Dispatcher", bg: "#8fa0e9", border: "#6d7fc6", text: "#1f2e6a" },
  { code: "HC", label: "Holiday Coverage", bg: "#6e89da", border: "#526bbc", text: "#f3f7ff" },
  { code: "HF", label: "Half Day Off", bg: "#f0b4c6", border: "#cd91a5", text: "#61283c" },
  { code: "JD", label: "Jury Duty", bg: "#d6af5b", border: "#b58e3f", text: "#4d380d" },
  { code: "M1", label: "Monitoring Morning", bg: "#58a9f2", border: "#3a84cc", text: "#0d3d72" },
  { code: "M2", label: "Monitoring Afternoon", bg: "#76c4ef", border: "#54a2cb", text: "#124a67" },
  { code: "MA", label: "Medical Appointment", bg: "#e483b3", border: "#c66291", text: "#5b1d40" },
  { code: "P", label: "Parental Leave", bg: "#c29bd8", border: "#9f79b9", text: "#46245e" },
  { code: "SL", label: "Sick Leave", bg: "#ef7c77", border: "#cd5d58", text: "#5f1a18" },
  { code: "STA", label: "Short Term Assignment", bg: "#a88fe5", border: "#856fc2", text: "#33235f" },
  { code: "V", label: "Vacation / Annual Leave", bg: "#61d39a", border: "#46ae79", text: "#155138" },
  { code: "W", label: "Weekend Shift", bg: "#f59a7a", border: "#d2775a", text: "#5b2718" },
  { code: "WFH", label: "Work From Home", bg: "#7ed07d", border: "#5cad5c", text: "#1d4d1d" },
  { code: "WO", label: "Weekend Off", bg: "#d88080", border: "#b85f5f", text: "#541a1a" },
  { code: "WS", label: "Weekend Standby", bg: "#f2b087", border: "#cf8d65", text: "#5c3418" },
  { code: "NFT", label: "Not available for tickets", bg: "#46484f", border: "#2f3137", text: "#ffffff" },
  { code: "1HF", label: "NFT for 1st Half", bg: "#f1d18d", border: "#cdad69", text: "#5d4315" },
  { code: "2HF", label: "NFT for 2nd Half", bg: "#dfc772", border: "#bca452", text: "#4f3b11" }
];

let selectedDayCell = null;
let currentEmployeeKey = "pragati";

function updateDesktopState(isCollapsed) {
  layout.classList.toggle("menu-collapsed", isCollapsed);
  menuToggle.setAttribute("aria-expanded", String(!isCollapsed));
}

function openMobileMenu() {
  layout.classList.add("menu-open");
  menuToggle.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
}

function closeMobileMenu() {
  layout.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

function closePanels() {
  teamsItem.classList.remove("open");
  issPanel.parentElement.classList.remove("open");
  statusItem.classList.remove("open");
  teamsToggle.setAttribute("aria-expanded", "false");
  issToggle.setAttribute("aria-expanded", "false");
  statusToggle.setAttribute("aria-expanded", "false");
}

function markEmployeeCalendar(highlights) {
  dayCells.forEach((cell) => {
    cell.classList.remove("employee-highlight");
  });

  highlights.forEach((day) => {
    const match = document.querySelector(`.day.in-month[data-day="${day}"]`);
    if (match && !match.classList.contains("status-applied")) {
      match.classList.add("employee-highlight");
    }
  });
}

function applyEmployee(employeeKey) {
  const selected = employees[employeeKey];
  if (!selected) {
    return;
  }
  currentEmployeeKey = employeeKey;

  employeeName.textContent = selected.name;
  employeeMeta.textContent = selected.meta;
  monthLabel.textContent = `April 2026 - ${selected.name}`;
  shiftSelect.value = selected.shift;

  markEmployeeCalendar(selected.highlights);

  teamOptions.forEach((option) => {
    option.classList.toggle("active", option.dataset.employee === employeeKey);
  });
}

function updateProfilePopup() {
  const selected = employees[currentEmployeeKey];
  if (!selected) {
    return;
  }

  popupName.textContent = selected.name;
  popupManager.textContent = selected.manager;
  popupUserId.textContent = selected.userId;
  popupLocation.textContent = selected.location;
  popupShift.textContent = shiftSelect.value;
}

function openProfilePopup() {
  updateProfilePopup();
  profilePopupBackdrop.classList.add("open");
  profilePopupBackdrop.setAttribute("aria-hidden", "false");
  positionProfilePopup();
}

function closeProfilePopup() {
  profilePopupBackdrop.classList.remove("open");
  profilePopupBackdrop.setAttribute("aria-hidden", "true");
}

function positionProfilePopup() {
  const triggerRect = profileTrigger.getBoundingClientRect();
  const panelWidth = Math.min(370, window.innerWidth - 16);
  const panelHeight = 290;

  let left = triggerRect.right - panelWidth;
  let top = triggerRect.bottom + 8;

  if (left < 8) {
    left = 8;
  }
  if (left + panelWidth > window.innerWidth - 8) {
    left = window.innerWidth - panelWidth - 8;
  }
  if (top + panelHeight > window.innerHeight - 8) {
    top = Math.max(8, triggerRect.top - panelHeight - 8);
  }

  profilePopupPanel.style.left = `${left}px`;
  profilePopupPanel.style.top = `${top}px`;
}

function getStatusByCode(code) {
  return statusCodes.find((item) => item.code === code);
}

function paintDateCell(cell, statusCode) {
  const status = getStatusByCode(statusCode);
  if (!status) {
    return;
  }

  cell.classList.add("status-applied");
  cell.classList.remove("employee-highlight");
  cell.dataset.statusCode = status.code;
  cell.title = `${status.code} - ${status.label}`;

  const existingBadge = cell.querySelector(".day-status-badge");
  if (existingBadge) {
    existingBadge.remove();
  }

  const badge = document.createElement("span");
  badge.className = "day-status-badge";
  badge.textContent = status.code;
  badge.style.background = status.bg;
  badge.style.borderColor = status.border;
  badge.style.color = status.text;
  cell.appendChild(badge);
}

function clearDateCellStatus(cell) {
  cell.classList.remove("status-applied");
  delete cell.dataset.statusCode;
  cell.title = "";

  const existingBadge = cell.querySelector(".day-status-badge");
  if (existingBadge) {
    existingBadge.remove();
  }

  const selected = employees[currentEmployeeKey];
  const dayNumber = Number(cell.dataset.day);
  if (selected && selected.highlights.includes(dayNumber)) {
    cell.classList.add("employee-highlight");
  }
}

function createStatusOption(status) {
  return `
    <button class="status-option" data-status="${status.code}">
      <span class="status-chip" style="background:${status.bg}; border-color:${status.border}; color:${status.text};">${status.code}</span>
      <span class="status-option-label">${status.label}</span>
    </button>
  `;
}

function renderStatusLegend() {
  statusLegendList.innerHTML = statusCodes
    .map(
      (status) => `
        <div class="status-legend-item">
          <span class="status-chip" style="background:${status.bg}; border-color:${status.border}; color:${status.text};">${status.code}</span>
          <span>${status.label}</span>
        </div>
      `
    )
    .join("");
}

function renderDateStatusOptions(searchTerm = "") {
  const query = searchTerm.trim().toLowerCase();
  const filtered = statusCodes.filter((status) => {
    return status.code.toLowerCase().includes(query) || status.label.toLowerCase().includes(query);
  });

  const clearAction = `<button class="status-option clear-status" data-action="clear">Clear applied status</button>`;
  const options = filtered.map(createStatusOption).join("");
  dateStatusOptions.innerHTML = clearAction + options;
}

function hideDateDropdown() {
  dateStatusDropdown.classList.remove("open");
  dateStatusDropdown.setAttribute("aria-hidden", "true");
}

function openDateDropdown(dayCell) {
  selectedDayCell = dayCell;

  const day = dayCell.dataset.day;
  selectedDateLabel.textContent = `Apply status for ${day} April 2026`;
  dateStatusSearch.value = "";
  renderDateStatusOptions("");

  if (!mobileBreakpoint.matches) {
    const areaRect = calendarArea.getBoundingClientRect();
    const dayRect = dayCell.getBoundingClientRect();
    const left = dayRect.left - areaRect.left + 6;
    const top = dayRect.bottom - areaRect.top + 6;

    dateStatusDropdown.style.left = `${Math.max(4, Math.min(left, areaRect.width - 320))}px`;
    dateStatusDropdown.style.top = `${Math.max(8, Math.min(top, areaRect.height - 300))}px`;
    dateStatusDropdown.style.transform = "";
  }

  dateStatusDropdown.classList.add("open");
  dateStatusDropdown.setAttribute("aria-hidden", "false");
  dateStatusSearch.focus();
}

function handleMenuToggle() {
  if (mobileBreakpoint.matches) {
    const isOpen = layout.classList.contains("menu-open");
    if (isOpen) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
    return;
  }

  const isCollapsed = layout.classList.contains("menu-collapsed");
  updateDesktopState(!isCollapsed);
}

function syncLayoutForViewport() {
  if (mobileBreakpoint.matches) {
    layout.classList.remove("menu-collapsed");
    menuToggle.setAttribute("aria-expanded", String(layout.classList.contains("menu-open")));
    return;
  }

  closeMobileMenu();
  menuToggle.setAttribute("aria-expanded", String(!layout.classList.contains("menu-collapsed")));
}

menuToggle.addEventListener("click", handleMenuToggle);
overlay.addEventListener("click", closeMobileMenu);

teamsToggle.addEventListener("click", () => {
  const currentlyOpen = teamsItem.classList.contains("open");
  closePanels();
  teamsItem.classList.toggle("open", !currentlyOpen);
  teamsToggle.setAttribute("aria-expanded", String(!currentlyOpen));
});

issToggle.addEventListener("click", () => {
  const issItem = issPanel.parentElement;
  const currentlyOpen = issItem.classList.contains("open");
  closePanels();
  issItem.classList.toggle("open", !currentlyOpen);
  issToggle.setAttribute("aria-expanded", String(!currentlyOpen));
});

statusToggle.addEventListener("click", () => {
  const currentlyOpen = statusItem.classList.contains("open");
  closePanels();
  statusItem.classList.toggle("open", !currentlyOpen);
  statusToggle.setAttribute("aria-expanded", String(!currentlyOpen));
});

teamOptions.forEach((option) => {
  option.addEventListener("click", () => {
    applyEmployee(option.dataset.employee);
    if (mobileBreakpoint.matches) {
      closeMobileMenu();
    }
  });
});

shiftSelect.addEventListener("change", () => {
  employeeMeta.textContent = `M | ${shiftSelect.value}`;
  monthLabel.textContent = `April 2026 - ${employeeName.textContent}`;
  updateProfilePopup();
});

dayCells.forEach((cell) => {
  cell.addEventListener("click", () => {
    openDateDropdown(cell);
  });
});

dateStatusSearch.addEventListener("input", () => {
  renderDateStatusOptions(dateStatusSearch.value);
});

dateStatusOptions.addEventListener("click", (event) => {
  const statusButton = event.target.closest(".status-option");
  if (!statusButton || !selectedDayCell) {
    return;
  }

  if (statusButton.dataset.action === "clear") {
    clearDateCellStatus(selectedDayCell);
    hideDateDropdown();
    return;
  }

  paintDateCell(selectedDayCell, statusButton.dataset.status);
  hideDateDropdown();
});

closeDateDropdownBtn.addEventListener("click", hideDateDropdown);
profileTrigger.addEventListener("click", openProfilePopup);
profilePopupClose.addEventListener("click", closeProfilePopup);
profilePopupBackdrop.addEventListener("click", (event) => {
  if (event.target === profilePopupBackdrop) {
    closeProfilePopup();
  }
});
window.addEventListener("resize", () => {
  if (profilePopupBackdrop.classList.contains("open")) {
    positionProfilePopup();
  }
});

document.addEventListener("click", (event) => {
  const clickedInsideDay = event.target.closest(".day.in-month");
  const clickedInsideDropdown = event.target.closest("#dateStatusDropdown");
  if (!clickedInsideDay && !clickedInsideDropdown) {
    hideDateDropdown();
  }
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMobileMenu();
    closePanels();
    hideDateDropdown();
    closeProfilePopup();
  }
});

mobileBreakpoint.addEventListener("change", syncLayoutForViewport);
renderStatusLegend();
applyEmployee("pragati");
updateProfilePopup();
syncLayoutForViewport();
