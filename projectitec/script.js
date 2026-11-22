// MediQueue CPU Scheduling Simulator
// This is a simple, non-preemptive simulator for FCFS, SJF, and Priority.
// Round Robin uses the time quantum entered on the Overview page.

const schedulerSelect = document.querySelector(".desk-fields select");
const quantumInput = document.querySelector(".desk-fields input");
const buttons = document.querySelectorAll(".desk-buttons .btn");

const startButton = buttons[0];
const pauseButton = buttons[1];
const stepButton = buttons[2];
const resetButton = buttons[3];

const clock = document.querySelector(".clock");
const cpuStatus = document.querySelector(".board-status");
const queueDisplay = document.querySelector(".queue");
const timeline = document.querySelector(".timeline");
const logBox = document.querySelector(".log-box");
const tableRows = document.querySelectorAll(".records tbody tr");
const metricNumbers = document.querySelectorAll(".stats .big-number");

let processes = [];
let schedule = [];
let currentTime = 0;
let timer = null;

// Read process details from the table in index.html.
function readProcessesFromTable() {
    processes = Array.from(tableRows).map((row, index) => {
        const cells = row.querySelectorAll("td");

        return {
            id: index,
            pid: cells[0].querySelector(".os")?.textContent.trim() || `P${index + 1}`,
            name: cells[0].querySelector(".story")?.textContent.trim() || `Patient ${index + 1}`,
            priority: Number(cells[2].textContent.trim()),
            arrival: Number(cells[3].textContent.trim()),
            burst: Number(cells[4].textContent.trim())
        };
    });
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

    if (runningSegment) {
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
        const isRunning = runningSegment?.pid === process.pid;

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

        if (runningSegment?.pid === process.pid) {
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
            `<span class="pill">` +
            `<span class="story">${state}</span>` +
            `<span class="os">${state}</span>` +
            `</span>`;

        cells[5].textContent = remaining;
        cells[6].textContent = completion !== undefined && completion <= currentTime
            ? waiting
            : "–";
        cells[7].textContent = completion !== undefined && completion <= currentTime
            ? turnaround
            : "–";
        cells[8].textContent = hasStarted ? response : "–";
    });

    // Draw the part of the Gantt chart that has already happened.
    timeline.innerHTML = "";

    schedule.forEach(segment => {
        if (segment.start >= currentTime) {
            return;
        }

        const visibleEnd = Math.min(segment.end, currentTime);
        const duration = visibleEnd - segment.start;

        if (duration <= 0) {
            return;
        }

        const block = document.createElement("div");
        block.textContent = `${segment.pid} (${segment.start}-${visibleEnd})`;
        block.style.flex = `${duration} 1 0`;
        block.style.minWidth = "70px";
        block.style.padding = "10px";
        block.style.margin = "2px";
        block.style.borderRadius = "8px";
        block.style.textAlign = "center";
        block.style.fontWeight = "700";
        block.style.background = segment.pid === "IDLE" ? "#e5e7eb" : "#eeeffd";
        block.style.color = "#122056";

        timeline.appendChild(block);
    });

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
}

function addLog(message) {
    const line = document.createElement("div");
    line.textContent = `[Time ${currentTime}] ${message}`;
    logBox.appendChild(line);
    logBox.scrollTop = logBox.scrollHeight;
}

function stepSimulation() {
    const finalTime = Math.max(...schedule.map(segment => segment.end), 0);

    if (currentTime >= finalTime) {
        pauseSimulation();
        return;
    }

    currentTime++;
    renderPage();

    if (currentTime >= finalTime) {
        pauseSimulation();
        addLog("Simulation finished.");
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
    logBox.innerHTML = "";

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

// Set up the simulator when the page loads.
readProcessesFromTable();
buildSchedule();
renderPage();
addLog(`Ready to run ${schedulerSelect.value}.`);