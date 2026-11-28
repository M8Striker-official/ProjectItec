// MediQueue CPU Scheduling Simulator
// This is a simple, non-preemptive simulator for FCFS, SJF, and Priority.
// Round Robin uses the time quantum entered on the Overview page.

const schedulerSelect = document.querySelector(".desk-fields select");
const quantumInput = document.querySelector(".desk-fields input");
const buttons = document.querySelectorAll(".desk-buttons .btn");
const viewSwitch = document.querySelector("#viewSwitch");
const schedulerTrigger = document.querySelector("#schedulerTrigger");
const schedulerSelected = document.querySelector("#schedulerSelected");
const schedulerMenu = document.querySelector("#schedulerMenu");
const schedulerTooltip = document.querySelector("#schedulerTooltip");

function updateSchedulerOptionText() {
    const osView = viewSwitch.checked;
    schedulerSelect.querySelectorAll("option").forEach(option => {
        option.textContent = osView ? option.dataset.os : option.dataset.story;
    });
    schedulerSelected.textContent = osView
        ? schedulerSelect.selectedOptions[0].dataset.os
        : schedulerSelect.selectedOptions[0].dataset.story;
    const severityInput = document.querySelector("#fSev");
    const nameInput = document.querySelector("#fName");
    if (severityInput) {
        severityInput.placeholder = "Priority only";
        severityInput.min = "1";
        severityInput.max = osView ? "9" : "5";
    }
    document.querySelectorAll("input.sev").forEach(input => {
        input.max = osView ? "9" : "5";
    });
    if (nameInput) nameInput.placeholder = osView ? "P1-P99" : "Patient C-Z";
    renderSchedulerMenu();
}

function hideSchedulerTooltip() {
    schedulerTooltip.classList.remove("visible");
}

function showSchedulerTooltip(option, target) {
    const osView = viewSwitch.checked;
    schedulerTooltip.textContent = osView
        ? option.dataset.osExplanation
        : option.dataset.storyExplanation;

    const rect = target.getBoundingClientRect();
    const tooltipWidth = 280;
    let left = rect.left - tooltipWidth - 10;
    if (left < 12) left = 12;
    left = Math.max(12, left);

    schedulerTooltip.style.left = `${left}px`;
    schedulerTooltip.style.top = `${Math.max(12, rect.top + rect.height / 2 - 35)}px`;
    schedulerTooltip.classList.add("visible");
}

function renderSchedulerMenu() {
    const osView = viewSwitch.checked;
    schedulerMenu.innerHTML = "";

    schedulerSelect.querySelectorAll("option").forEach(option => {
        const item = document.createElement("button");
        item.type = "button";
        item.className = "scheduler-option";
        item.setAttribute("role", "option");
        item.setAttribute("aria-selected", String(option.value === schedulerSelect.value));
        item.textContent = osView ? option.dataset.os : option.dataset.story;
        if (option.value === schedulerSelect.value) item.classList.add("selected");

        item.addEventListener("mouseenter", () => showSchedulerTooltip(option, item));
        item.addEventListener("mouseleave", hideSchedulerTooltip);
        item.addEventListener("focus", () => showSchedulerTooltip(option, item));
        item.addEventListener("blur", hideSchedulerTooltip);
        item.addEventListener("click", () => {
            schedulerSelect.value = option.value;
            updateSchedulerOptionText();
            schedulerMenu.classList.remove("open");
            schedulerTrigger.setAttribute("aria-expanded", "false");
            hideSchedulerTooltip();
            schedulerSelect.dispatchEvent(new Event("change", { bubbles: true }));
        });
        schedulerMenu.appendChild(item);
    });
}

schedulerTrigger.addEventListener("click", () => {
    const open = !schedulerMenu.classList.contains("open");
    schedulerMenu.classList.toggle("open", open);
    schedulerTrigger.setAttribute("aria-expanded", String(open));
    if (!open) hideSchedulerTooltip();
});

document.addEventListener("click", event => {
    if (!event.target.closest(".scheduler-dropdown")) {
        schedulerMenu.classList.remove("open");
        schedulerTrigger.setAttribute("aria-expanded", "false");
        hideSchedulerTooltip();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        schedulerMenu.classList.remove("open");
        schedulerTrigger.setAttribute("aria-expanded", "false");
        hideSchedulerTooltip();
    }
});

viewSwitch.addEventListener("change", updateSchedulerOptionText);
updateSchedulerOptionText();

const startButton = buttons[0];
const pauseButton = buttons[1];
const stepButton = buttons[2];
const resetButton = buttons[3];

const clock = document.querySelector(".clock");
const cpuStatus = document.querySelector(".board-status");
const queueDisplay = document.querySelector(".queue");
const timeline = document.querySelector(".timeline");
const logBox = document.querySelector(".log-box");
let tableRows = [];   // rebuilt by buildTable(), because patients can be added
const addButton = document.querySelector("#addBtn");
const backButton = document.querySelector("#backBtn");
const slider = document.querySelector("#tm");      // Time Machine slider
const note = document.querySelector("#note");
const metricNumbers = document.querySelectorAll(".stats .big-number");

let processes = [];
let schedule = [];
let currentTime = 0;
let timer = null;

// NEW: the patient list is the data. The table is drawn from it.
// burst = treatment time, priority = severity (null = not given yet), parent = patient number or null
let patients = [
    { name: "Patient A", priority: 3, arrival: 0, burst: 5, parent: null },
    { name: "Patient B", priority: 1, arrival: 1, burst: 3, parent: null },
];

let logs = [];      // log lines with their time, so rewinding can hide future ones
let maxTime = 0;    // furthest time reached (to know when we are viewing the past)

const storyWords = {
    NEW: "Not yet arrived",
    READY: "In waiting room",
    RUNNING: "With doctor",
    DONE: "Discharged"
};

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
}

// Text that shows in both views.
function two(story, os) {
    return `<span class="story">${story}</span><span class="os">${os}</span>`;
}

// Name of a patient in both views.
function nameOf(index) {
    return two(escapeHTML(patients[index].name), "P" + (index + 1));
}

// True when Priority is selected but some patient has no severity yet.
function needSeverity() {
    return schedulerSelect.value === "Priority" && patients.some(p => p.priority == null);
}

// Draw the patient table rows from the patients list.
function buildTable() {
    const maxPriority = viewSwitch.checked ? 9 : 5;
    const sevInput = i => `<input class="sev" type="number" min="1" max="${maxPriority}" data-i="${i}" style="width:60px">`;

    document.querySelector(".records tbody").innerHTML = patients.map((p, i) => `
        <tr>
            <td style="padding-left:${14 + (p.parent ? 22 : 0)}px"><b>${nameOf(i)}</b></td>
            <td></td>
            <td>${p.priority ?? (schedulerSelect.value === "Priority" ? sevInput(i) : "–")}</td>
            <td>${p.arrival}</td>
            <td>${p.burst}</td>
            <td>${p.burst}</td>
            <td>–</td> <!-- Completion -->
            <td>–</td> <!-- Waiting -->
            <td>–</td> <!-- Turnaround -->
            <td>–</td> <!-- Response -->
            <td>–</td> <!-- Registers -->
            <td>${p.parent ? nameOf(p.parent - 1) : "–"}</td>
        </tr>`).join("");

    tableRows = document.querySelectorAll(".records tbody tr");
}

// Read process details from the patients list (was: from the table).
function readProcessesFromTable() {
    processes = patients.map((p, index) => ({
        id: index,
        pid: `P${index + 1}`,
        name: p.name,
        priority: p.priority ?? 99,   // missing severity goes last
        arrival: p.arrival,
        burst: p.burst
    }));
}

// Add one segment to the Gantt chart.
function addSegment(pid, start, end) {
    schedule.push({
        pid: pid,
        start: start,
        end: end
    });
}

// Get all processes that have arrived and still need CPU time.
function getReadyProcesses(remaining, time) {
    return processes
        .filter(process => process.arrival <= time && remaining[process.id] > 0)
        .sort((a, b) => a.arrival - b.arrival || a.id - b.id);
}

// Build the schedule selected in the Scheduler menu.
function buildSchedule() {
    schedule = [];

    if (processes.length === 0) {
        return;
    }

    const remaining = {};
    processes.forEach(process => {
        remaining[process.id] = process.burst;
    });

    const choice = schedulerSelect.value.toLowerCase();
    let time = Math.min(...processes.map(process => process.arrival));

    // Round Robin CPU Scheduling
    // Each ready process gets the CPU for up to one time quantum.
    if (choice.includes("round")) {
        const quantum = Math.max(1, Number(quantumInput.value) || 1);
        const readyQueue = [];
        const hasEnteredQueue = {};

        while (Object.values(remaining).some(value => value > 0)) {
            // Add newly arrived processes to the ready queue.
            processes.forEach(process => {
                if (
                    process.arrival <= time &&
                    remaining[process.id] > 0 &&
                    !hasEnteredQueue[process.id]
                ) {
                    readyQueue.push(process);
                    hasEnteredQueue[process.id] = true;
                }
            });

            // If nobody is ready, move time forward to the next arrival.
            if (readyQueue.length === 0) {
                const nextArrival = processes
                    .filter(process => remaining[process.id] > 0)
                    .map(process => process.arrival)
                    .sort((a, b) => a - b)[0];

                if (nextArrival === undefined) {
                    break;
                }

                if (nextArrival > time) {
                    addSegment("IDLE", time, nextArrival);
                    time = nextArrival;
                }

                continue;
            }

            const process = readyQueue.shift();
            const runTime = Math.min(quantum, remaining[process.id]);

            addSegment(process.pid, time, time + runTime);
            time += runTime;
            remaining[process.id] -= runTime;

            // Add processes that arrived while this process was running.
            processes.forEach(newProcess => {
                if (
                    newProcess.arrival <= time &&
                    remaining[newProcess.id] > 0 &&
                    !hasEnteredQueue[newProcess.id]
                ) {
                    readyQueue.push(newProcess);
                    hasEnteredQueue[newProcess.id] = true;
                }
            });

            // If it still needs CPU time, put it at the back of the queue.
            if (remaining[process.id] > 0) {
                readyQueue.push(process);
            }
        }

        return;
    }

    // FCFS CPU Scheduling
    // The process that arrived first gets the CPU first.
    // SJF / SJN CPU Scheduling
    // The ready process with the shortest burst time gets the CPU first.
    // Priority CPU Scheduling
    // The ready process with the smallest priority number goes first.
    while (Object.values(remaining).some(value => value > 0)) {
        const ready = getReadyProcesses(remaining, time);

        // If no process has arrived yet, add an idle segment.
        if (ready.length === 0) {
            const nextArrival = processes
                .filter(process => remaining[process.id] > 0)
                .map(process => process.arrival)
                .sort((a, b) => a - b)[0];

            if (nextArrival === undefined) {
                break;
            }

            if (nextArrival > time) {
                addSegment("IDLE", time, nextArrival);
                time = nextArrival;
            }

            continue;
        }

        let chosenProcess = ready[0];

        if (choice.includes("sjf")) {
            // SJF / SJN: shortest burst time first.
            chosenProcess = ready.sort(
                (a, b) => a.burst - b.burst || a.arrival - b.arrival
            )[0];
        } else if (choice.includes("priority")) {
            // Priority: smallest number means highest priority.
            chosenProcess = ready.sort(
                (a, b) => a.priority - b.priority || a.arrival - b.arrival
            )[0];
        }
        // Otherwise, use FCFS: the earliest arrival is first.

        addSegment(
            chosenProcess.pid,
            time,
            time + remaining[chosenProcess.id]
        );

        time += remaining[chosenProcess.id];
        remaining[chosenProcess.id] = 0;
    }
}

// Find when each process finishes.
function getCompletionTimes() {
    const completionTimes = {};
    const executedTime = {};

    processes.forEach(process => {
        executedTime[process.id] = 0;
    });

    schedule.forEach(segment => {
        if (segment.pid === "IDLE") {
            return;
        }

        const process = processes.find(item => item.pid === segment.pid);

        if (!process) {
            return;
        }

        executedTime[process.id] += segment.end - segment.start;

        if (
            executedTime[process.id] >= process.burst &&
            completionTimes[process.id] === undefined
        ) {
            completionTimes[process.id] = segment.end;
        }
    });

    return completionTimes;
}

// Find which process is running at the current time.
function getRunningProcess() {
    return schedule.find(segment =>
        segment.start <= currentTime &&
        currentTime < segment.end &&
        segment.pid !== "IDLE"
    );
}

// Update the table, queue, CPU display, metrics, chart, and clock.
function renderPage() {
    const completionTimes = getCompletionTimes();
    const runningSegment = getRunningProcess();

    clock.textContent = `Time: ${currentTime}`;

    if (runningSegment && currentTime > 0) {
        cpuStatus.innerHTML =
            `<span class="story">${runningSegment.pid} in treatment</span>` +
            `<span class="os">${runningSegment.pid} running</span>`;
    } else {
        cpuStatus.innerHTML =
            `<span class="story">Doctor free</span>` +
            `<span class="os">CPU idle</span>`;
    }

    const waitingProcesses = processes.filter(process => {
        const isArrived = process.arrival <= currentTime;
        const isFinished = completionTimes[process.id] <= currentTime;
        const isRunning = currentTime > 0 && runningSegment?.pid === process.pid;

        return isArrived && !isFinished && !isRunning;
    });

    if (waitingProcesses.length === 0) {
        queueDisplay.textContent = "—";
    } else {
        queueDisplay.innerHTML = waitingProcesses
            .map(process => `<span class="ticket">${process.pid}</span>`)
            .join("");
    }

    // Update each process row in the table.
    tableRows.forEach((row, index) => {
        const process = processes[index];
        const cells = row.querySelectorAll("td");
        const completion = completionTimes[process.id];

        let state = "NEW";

        if (process.arrival <= currentTime) {
            state = "READY";
        }

        if (currentTime > 0 && runningSegment?.pid === process.pid) {
            state = "RUNNING";
        }

        if (completion !== undefined && completion <= currentTime) {
            state = "DONE";
        }

        let timeUsed = 0;

        schedule.forEach(segment => {
            if (segment.pid === process.pid && segment.start < currentTime) {
                timeUsed += Math.max(
                    0,
                    Math.min(segment.end, currentTime) - segment.start
                );
            }
        });

        const remaining = Math.max(0, process.burst - timeUsed);
        const hasStarted = timeUsed > 0;
        const waiting = completion === undefined
            ? "–"
            : completion - process.arrival - process.burst;
        const turnaround = completion === undefined
            ? "–"
            : completion - process.arrival;

        let response = "–";

        if (hasStarted) {
            const firstRun = schedule.find(segment => segment.pid === process.pid);
            response = firstRun.start - process.arrival;
        }

        cells[1].innerHTML =
        `<span class="pill s-${state === "DONE" ? "terminated" : state.toLowerCase()}">` +
        `<span class="story">${storyWords[state]}</span>` +
        `<span class="os">${state}</span>` +
        `</span>`;

        // Remaining treatment time
        cells[5].textContent = remaining;

        // Completion time
        cells[6].textContent =
            completion !== undefined && completion <= currentTime
                ? completion
                : "–";

        // Waiting time
        cells[7].textContent =
            completion !== undefined && completion <= currentTime
                ? waiting
                : "–";

        // Turnaround time
        cells[8].textContent =
            completion !== undefined && completion <= currentTime
                ? turnaround
                : "–";

        // Response time
        cells[9].textContent = hasStarted ? response : "–";

        // Simulated registers: they live in the process, so they are "saved" while it waits.
        cells[10].textContent = `PC=${timeUsed} SP=100 AX=${timeUsed}`;
    });

    // Draw the complete planned Gantt chart. Completed, current, and upcoming
    // segments remain visible so the chart is not blank before the first step.
    timeline.innerHTML = "";
    if (schedule.length === 0) {
        timeline.textContent = "No processes to schedule.";
    } else {
        schedule.forEach((segment, index) => {
            const block = document.createElement("div");
            const isIdle = segment.pid === "IDLE";
            const isComplete = segment.end <= currentTime;
            const isCurrent = currentTime > 0 && segment.start <= currentTime && currentTime < segment.end;

            block.className = "gantt-block" +
                (isIdle ? " idle" : "") +
                (isComplete ? " completed" : "") +
                (isCurrent ? " current" : "") +
                (!isComplete && !isCurrent ? " upcoming" : "");
            block.style.flex = `${Math.max(1, segment.end - segment.start)} 0 0`;
            block.style.minWidth = "90px";
            block.textContent = `${segment.pid} (${segment.start}-${segment.end})`;
            block.title = `${segment.pid}: time ${segment.start} to ${segment.end}`;

            const previousProcess = schedule
                .slice(0, index)
                .filter(item => item.pid !== "IDLE")
                .at(-1);
            if (!isIdle && previousProcess && previousProcess.pid !== segment.pid) {
                block.classList.add("sw");
            }

            timeline.appendChild(block);
        });
    }

    // Calculate metrics after every process has finished.
    const allFinished = processes.every(process =>
        completionTimes[process.id] !== undefined &&
        completionTimes[process.id] <= currentTime
    );

    if (allFinished && processes.length > 0) {
        let totalWaiting = 0;
        let totalTurnaround = 0;
        let totalResponse = 0;

        processes.forEach(process => {
            const completion = completionTimes[process.id];
            const firstRun = schedule.find(segment => segment.pid === process.pid);

            totalTurnaround += completion - process.arrival;
            totalWaiting += completion - process.arrival - process.burst;
            totalResponse += firstRun.start - process.arrival;
        });

        metricNumbers[0].textContent =
            (totalWaiting / processes.length).toFixed(2);
        metricNumbers[1].textContent =
            (totalTurnaround / processes.length).toFixed(2);
        metricNumbers[2].textContent =
            (totalResponse / processes.length).toFixed(2);
    } else {
        metricNumbers[0].textContent = "–";
        metricNumbers[1].textContent = "–";
        metricNumbers[2].textContent = "–";
    }

    // Count changes from one process to another, ignoring idle time.
    let contextSwitches = 0;
    let previousProcess = null;

    schedule.forEach(segment => {
        if (segment.start >= currentTime || segment.pid === "IDLE") {
            return;
        }

        if (previousProcess !== null && previousProcess !== segment.pid) {
            contextSwitches++;
        }

        previousProcess = segment.pid;
    });

    metricNumbers[3].textContent = contextSwitches;

    // Time Machine slider, messages, and the log.
    slider.max = getFinalTime();
    slider.value = currentTime;
    startButton.disabled = stepButton.disabled = needSeverity();
    note.textContent = needSeverity()
        ? (viewSwitch.checked
            ? "Priority scheduling needs a priority (1-9) for every process. Fill the empty boxes in the table."
            : "Highest Priority Care needs a severity (1-5) for every patient. Fill the empty boxes in the table.")
        : currentTime < maxTime
            ? `Viewing the past (time ${currentTime}). Press Start or Step to continue from here.`
            : "";
    drawLog();
}

// Save one log line, then redraw the log.
function addLog(message) {
    logs.push({ t: currentTime, text: message });
    drawLog();
}

// Show only the log lines that happened up to the current time.
function drawLog() {
    logBox.innerHTML = logs
        .filter(line => line.t <= currentTime)
        .map(line => `<div>[Time ${line.t}] ${line.text}</div>`)
        .join("");
    logBox.scrollTop = logBox.scrollHeight;
}

// The time when the last process finishes.
function getFinalTime() {
    return Math.max(...schedule.map(segment => segment.end), 0);
}

// When a new process takes the CPU, log it. A different process than before = context switch.
function logDispatch() {
    const segment = schedule.find(s => s.start === currentTime - 1 && s.pid !== "IDLE");
    if (!segment) return;

    const before = schedule.filter(s => s.start < segment.start && s.pid !== "IDLE");
    const previous = before[before.length - 1];

    if (previous && previous.pid !== segment.pid) {
        const saved = schedule
            .filter(s => s.pid === previous.pid && s.start < segment.start)
            .reduce((sum, s) => sum + s.end - s.start, 0);

        logs.push({ t: segment.start, text: two(
            `Doctor switches: ${previous.pid} paused, ${segment.pid} called in`,
            `Context switch: saved ${previous.pid} (PC=${saved}), loaded ${segment.pid}`) });
    } else {
        logs.push({ t: segment.start, text: two(
            `${segment.pid} enters the treatment room`, `Dispatch ${segment.pid} to CPU`) });
    }
}

function stepSimulation() {
    const finalTime = getFinalTime();

    if (currentTime >= finalTime) {
        pauseSimulation();
        return;
    }

    currentTime++;

    const isNewTime = currentTime > maxTime;   // false when replaying the past
    if (isNewTime) {
        maxTime = currentTime;
        logDispatch();
    }

    renderPage();

    if (currentTime >= finalTime) {
        pauseSimulation();
        if (isNewTime) addLog("Simulation finished.");
    }
}

function startSimulation() {
    if (timer !== null) {
        return;
    }

    if (schedule.length === 0) {
        buildSchedule();
    }

    addLog("Simulation started.");
    timer = setInterval(stepSimulation, 1000);
}

function pauseSimulation() {
    if (timer !== null) {
        clearInterval(timer);
        timer = null;
        addLog("Simulation paused.");
    }
}

function resetSimulation() {
    pauseSimulation();
    currentTime = 0;
    logs = [];
    maxTime = 0;

    buildTable();
    readProcessesFromTable();
    buildSchedule();
    renderPage();

    addLog(`Ready to run ${schedulerSelect.value}.`);
}

// Button controls.
startButton.addEventListener("click", startSimulation);
pauseButton.addEventListener("click", pauseSimulation);
stepButton.addEventListener("click", stepSimulation);
resetButton.addEventListener("click", resetSimulation);

// Changing the scheduler or quantum resets the simulation.
schedulerSelect.addEventListener("change", resetSimulation);
quantumInput.addEventListener("change", resetSimulation);

// Time Machine, Add Patient, severity input

// Slider: jump to any earlier time. The schedule is already built, so we only move the clock.
slider.addEventListener("input", () => {
    pauseSimulation();
    currentTime = Number(slider.value);
    renderPage();
});

// Back button: go one time unit earlier.
backButton.addEventListener("click", () => {
    pauseSimulation();
    currentTime = Math.max(0, currentTime - 1);
    renderPage();
});

// Check the Add Patient form. Returns an error message, or "" when the patient was added.
function addPatient() {
    const name = document.querySelector("#fName").value.trim() ||
        `Patient ${String.fromCharCode(65 + patients.length)}`;
    const arrival = Number(document.querySelector("#fArr").value);
    const burst = Number(document.querySelector("#fBursts").value);
    const severity = document.querySelector("#fSev").value.trim();
    const parent = document.querySelector("#fParent").value.trim();

    if (!Number.isInteger(arrival) || arrival < 0) return "Arrival must be a whole number of 0 or more.";
    if (!Number.isInteger(burst) || burst < 1) return "Treatment time must be a whole number of 1 or more.";
    const maxSeverity = viewSwitch.checked ? 9 : 5;
    if (severity && (!Number.isInteger(Number(severity)) || Number(severity) < 1 || Number(severity) > maxSeverity)) {
        return `Severity must be a whole number from 1 to ${maxSeverity}.`;
    }
    if (schedulerSelect.value === "Priority" && !severity) {
        return viewSwitch.checked
            ? "Priority 1-9 is required for Priority scheduling."
            : "Severity 1-5 is required for Highest Priority Care.";
    }
    if (parent && !(Number(parent) >= 1 && Number(parent) <= patients.length)) {
        return "Parent must be an existing patient number.";
    }

    patients.push({
        name: name, arrival: arrival, burst: burst,
        priority: severity ? Number(severity) : null,
        parent: parent ? Number(parent) : null
    });
    return "";
}

addButton.addEventListener("click", () => {
    document.querySelector("#fErr").textContent = "";
    document.querySelector("#dlg").showModal();
});

document.querySelector("#fCancel").addEventListener("click", () => {
    document.querySelector("#dlg").close();
});

document.querySelector("#fOk").addEventListener("click", () => {
    const error = addPatient();
    document.querySelector("#fErr").textContent = error;

    if (!error) {
        document.querySelector("#dlg").close();
        resetSimulation();
    }
});

// Typing a missing severity inside the table.
document.querySelector(".records tbody").addEventListener("change", event => {
    if (event.target.classList.contains("sev")) {
        const severity = Number(event.target.value);
        const maxSeverity = viewSwitch.checked ? 9 : 5;
        if (!Number.isInteger(severity) || severity < 1 || severity > maxSeverity) {
            event.target.value = "";
            patients[Number(event.target.dataset.i)].priority = null;
        } else {
            patients[Number(event.target.dataset.i)].priority = severity;
        }
        resetSimulation();
    }
});

// Set up the simulator when the page loads.
buildTable();
readProcessesFromTable();
buildSchedule();
renderPage();
addLog(`Ready to run ${schedulerSelect.value}.`);