// MediQueue Benchmark: 4 algorithms x 3 workloads (CPU-heavy, I/O-heavy, balanced).
// Same rules as the Threads page: 1 CPU, 1 I/O device, bursts alternate CPU, IO, CPU...
// This file is "headless": simulate() never touches the page, so it can run 12 simulations instantly.

const ALGORITHMS = ["FCFS", "SJF", "Priority", "Round Robin"];
const QUANTUM = 2;   // used by Round Robin

// bursts: CPU, IO, CPU, IO, CPU ...   priority: 1 = most urgent
const WORKLOADS = [
    { story: "Mostly doctor time", os: "CPU-heavy", processes: [
        { arrival: 0, priority: 3, bursts: [8, 1, 6] },
        { arrival: 0, priority: 1, bursts: [5, 1, 7] },
        { arrival: 1, priority: 4, bursts: [10, 2, 4] },
        { arrival: 2, priority: 2, bursts: [3, 1, 9] },
        { arrival: 3, priority: 5, bursts: [6, 1, 5] } ] },
    { story: "Mostly laboratory waiting", os: "I/O-heavy", processes: [
        { arrival: 0, priority: 3, bursts: [2, 6, 2, 5, 2] },
        { arrival: 0, priority: 1, bursts: [1, 7, 2, 6, 1] },
        { arrival: 1, priority: 4, bursts: [2, 8, 1, 4, 2] },
        { arrival: 2, priority: 2, bursts: [1, 5, 2, 7, 1] },
        { arrival: 3, priority: 5, bursts: [3, 6, 2, 3, 1] } ] },
    { story: "A mixed day", os: "Balanced", processes: [
        { arrival: 0, priority: 3, bursts: [4, 3, 4] },
        { arrival: 0, priority: 1, bursts: [2, 4, 5, 2, 2] },
        { arrival: 1, priority: 4, bursts: [6, 2, 3] },
        { arrival: 2, priority: 2, bursts: [3, 3, 3, 3, 3] },
        { arrival: 3, priority: 5, bursts: [5, 2, 2, 4, 1] } ] }
];

// Scheduler decision: removes and returns the next process from the ready queue.
function takeNext(ready, algo) {
    let best = 0;
    ready.forEach((p, i) => {
        if (algo === "SJF" && p.left < ready[best].left) best = i;
        if (algo === "Priority" && p.priority < ready[best].priority) best = i;
    });
    return ready.splice(best, 1)[0];   // FCFS and Round Robin take the head
}

// Runs one workload with one algorithm, one time unit per loop. Returns the averages.
function simulate(workload, algo, quantum) {
    const procs = workload.map((w, i) => ({ pid: i + 1, arrival: w.arrival, priority: w.priority,
        bursts: w.bursts, idx: 0, left: w.bursts[0], state: "NEW", wait: 0, first: -1, finish: -1 }));
    const ready = [], ioQueue = [];
    const cpuTimeline = [], ioTimeline = [];   // who used the CPU / I/O device at each time unit (0 = nobody)
    let t = 0, cpu = null, io = null, slice = 0, last = null, switches = 0, busy = 0;

    while (procs.some(p => p.finish < 0) && t < 10000) {
        // 1) arrivals join the ready queue
        procs.forEach(p => { if (p.state === "NEW" && p.arrival <= t) { p.state = "READY"; ready.push(p); } });
        // 2) dispatch if the CPU is free (a different process than last time = context switch)
        if (!cpu && ready.length) {
            cpu = takeNext(ready, algo);
            if (cpu.first < 0) cpu.first = t;
            if (last !== null && last !== cpu.pid) switches++;
            last = cpu.pid; slice = 0;
        }
        // 3) everyone still in the ready queue waits this time unit
        ready.forEach(p => p.wait++);
        // 4) the CPU runs one unit
        if (cpu) { cpu.left--; slice++; busy++; }
        cpuTimeline.push(cpu ? cpu.pid : 0);
        // 5) the single I/O device works on one unit (FIFO)
        if (!io && ioQueue.length) io = ioQueue.shift();
        ioTimeline.push(io ? io.pid : 0);
        let ioDone = null;
        if (io) { io.left--; if (io.left === 0) { ioDone = io; io = null; } }
        if (ioDone) { ioDone.idx++; ioDone.left = ioDone.bursts[ioDone.idx]; ready.push(ioDone); }
        // 6) end of a CPU burst: finish, or go to I/O. Round Robin: quantum used up -> back of the queue
        if (cpu) {
            if (cpu.left === 0) {
                cpu.idx++;
                if (cpu.idx >= cpu.bursts.length) cpu.finish = t + 1;
                else { cpu.left = cpu.bursts[cpu.idx]; ioQueue.push(cpu); }
                cpu = null;
            } else if (algo === "Round Robin" && slice >= quantum) { ready.push(cpu); cpu = null; }
        }
        t++;
    }
    const avg = f => procs.reduce((s, p) => s + f(p), 0) / procs.length;
    return { wait: avg(p => p.wait), turnaround: avg(p => p.finish - p.arrival), response: avg(p => p.first - p.arrival),
             switches: switches, utilization: busy / t * 100, finish: t,
             cpuTimeline: cpuTimeline, ioTimeline: ioTimeline };
}

// Text that shows in both views.
const bothViews = (story, os) => `<span class="story">${story}</span><span class="os">${os}</span>`;

// Runs the 4 algorithms on one workload and returns the table rows. The best value is highlighted.
function benchmarkRows(label, processes, quantum) {
    const results = ALGORITHMS.map(a => ({ algo: a, ...simulate(processes, a, quantum) }));
    const low = key => Math.min(...results.map(r => r[key]));
    const high = key => Math.max(...results.map(r => r[key]));
    const cell = (r, key, better, text) => `<td class="${r[key] === better(key) ? "best" : ""}">${text}</td>`;

    return results.map((r, i) => `<tr>
        ${i === 0 ? `<td rowspan="4"><b>${label}</b></td>` : ""}
        <td>${r.algo}</td>
        ${cell(r, "wait", low, r.wait.toFixed(2))}
        ${cell(r, "turnaround", low, r.turnaround.toFixed(2))}
        ${cell(r, "response", low, r.response.toFixed(2))}
        ${cell(r, "switches", low, r.switches)}
        ${cell(r, "utilization", high, r.utilization.toFixed(1) + "%")}
        ${cell(r, "finish", low, r.finish)}
    </tr>`).join("");
}

// Fixed workloads (CPU-heavy, I/O-heavy, balanced) -> table #benchBody
function runBenchmark() {
    const filter = document.getElementById("workloadFilter");
    const selected = filter ? filter.value : "all";
    const workloads = selected === "all"
        ? WORKLOADS
        : WORKLOADS.map((workload, index) => ({ workload, index }))
            .filter(item => String(item.index) === selected)
            .map(item => item.workload);

    document.getElementById("benchBody").innerHTML = workloads
        .map(w => benchmarkRows(bothViews(w.story, w.os), w.processes, QUANTUM))
        .join("");
}

// The patients currently on the Overview page -> table #compareBody
// (they only have one CPU burst each, so there is no I/O in this comparison)
function compareMyPatients() {
    if (typeof patients === "undefined") return;   // this page has no patients list
    const workload = patients.map(p => ({ arrival: p.arrival, priority: p.priority ?? 99, bursts: [p.burst] }));
    const quantum = Math.max(1, Number(document.querySelector(".desk-fields input").value) || QUANTUM);

    document.getElementById("compareBody").innerHTML =
        benchmarkRows(bothViews("Your patients", "Current processes"), workload, quantum);
}

// ===== VIEW ONE RUN: input data + Gantt chart (CPU and I/O) + metrics =====

// Turns [1,1,1,0,2,2] into segments: P1 0-3, idle 3-4, P2 4-6 (0 = idle).
function toSegments(timeline) {
    const segments = [];
    timeline.forEach((pid, t) => {
        const last = segments[segments.length - 1];
        if (last && last.pid === pid) last.end = t + 1;
        else segments.push({ pid: pid, start: t, end: t + 1 });
    });
    return segments;
}

// Draws one lane of the Gantt chart. On the CPU lane, a red edge marks a context switch.
function drawLane(timeline, markSwitches) {
    let previous = null;
    return toSegments(timeline).map(s => {
        const isSwitch = markSwitches && s.pid !== 0 && previous !== null && previous !== s.pid;
        if (s.pid !== 0) previous = s.pid;
        const label = s.pid === 0
            ? bothViews("free", "idle")
            : bothViews(String.fromCharCode(64 + s.pid), "P" + s.pid);

        return `<div class="run-block${s.pid === 0 ? " idle" : ""}${isSwitch ? " sw" : ""}"
                     style="flex:${s.end - s.start} 0 0" title="${s.start}-${s.end}">
                    <b>${label}</b><small>${s.start}-${s.end}</small></div>`;
    }).join("");
}

// Shows the selected workload + algorithm: title, input dataset, Gantt chart, final metrics.
function showRun() {
    const w = WORKLOADS[Number(document.getElementById("viewWorkload").value)];
    const algo = document.getElementById("viewAlgo").value;
    const r = simulate(w.processes, algo, QUANTUM);
    const stat = (value, story, os) => `<div class="stat"><span class="big-number">${value}</span>${bothViews(story, os)}</div>`;

    document.getElementById("runTitle").innerHTML =
        `<b>${bothViews(w.story, w.os)}</b> · ${algo}${algo === "Round Robin" ? " (quantum " + QUANTUM + ")" : ""}`;

    document.getElementById("runInput").innerHTML = w.processes.map((p, i) => `<tr>
        <td><b>${bothViews("Patient " + String.fromCharCode(65 + i), "P" + (i + 1))}</b></td>
        <td>${p.arrival}</td>
        <td>${p.bursts.map((b, k) => (k % 2 ? "I/O " : "CPU ") + b).join(" → ")}</td>
        <td>${p.priority}</td></tr>`).join("");

    document.getElementById("runCpu").innerHTML = drawLane(r.cpuTimeline, true);
    document.getElementById("runIo").innerHTML = drawLane(r.ioTimeline, false);

    document.getElementById("runMetrics").innerHTML =
        stat(r.wait.toFixed(2), "Avg waited", "Avg waiting") +
        stat(r.turnaround.toFixed(2), "Avg total stay", "Avg turnaround") +
        stat(r.response.toFixed(2), "Avg first seen", "Avg response") +
        stat(r.switches, "Doctor switches", "Context switches") +
        stat(r.utilization.toFixed(1) + "%", "Doctor busy", "CPU utilization") +
        stat(r.finish, "Day ends at", "Finish time");
}

// Goes to the next of the 12 runs (handy for taking the 12 evidence screenshots).
function nextRun() {
    const workloadSelect = document.getElementById("viewWorkload");
    const algoSelect = document.getElementById("viewAlgo");
    const total = WORKLOADS.length * ALGORITHMS.length;
    const next = (Number(workloadSelect.value) * ALGORITHMS.length + algoSelect.selectedIndex + 1) % total;

    workloadSelect.value = Math.floor(next / ALGORITHMS.length);
    algoSelect.selectedIndex = next % ALGORITHMS.length;
    showRun();
}

// Each page only wires up the parts it actually has.
if (typeof document !== "undefined") {
    const runBtn = document.getElementById("runBench");
    const compareBtn = document.getElementById("compareBtn");

    if (runBtn) runBtn.addEventListener("click", runBenchmark);
    if (document.getElementById("benchBody")) runBenchmark();
    const workloadFilter = document.getElementById("workloadFilter");
    if (workloadFilter) workloadFilter.addEventListener("change", runBenchmark);
    if (compareBtn) compareBtn.addEventListener("click", compareMyPatients);

    const viewWorkload = document.getElementById("viewWorkload");
    if (viewWorkload) {
        const viewAlgo = document.getElementById("viewAlgo");
        viewWorkload.innerHTML = WORKLOADS.map((w, i) => `<option value="${i}">${w.os}</option>`).join("");
        viewAlgo.innerHTML = ALGORITHMS.map(a => `<option>${a}</option>`).join("");
        viewWorkload.addEventListener("change", showRun);
        viewAlgo.addEventListener("change", showRun);
        document.getElementById("nextRunBtn").addEventListener("click", nextRun);
        showRun();
    }
}
if (typeof module !== "undefined") module.exports = { simulate, WORKLOADS, ALGORITHMS, QUANTUM };
