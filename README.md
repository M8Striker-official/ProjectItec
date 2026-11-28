# 🏥 MediQueue

> **A hospital-themed CPU scheduling and kernel simulaton**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-brightgreen)](https://m8striker-official.github.io/ProjectItec/)

**Course:** ITEC 55 · Story Kernel Project

<!-- ADD: screenshot or GIF of the Overview page -->
![MediQueue Overview](docs/overview.png)

🔗 **Live demo:** (https://m8striker-official.github.io/ProjectItec/index.html)

---

## 📑 Table of Contents

1. [About the Project](#-about-the-project)
2. [Story ↔ OS Mapping](#-story--os-mapping)
3. [Features](#-features)
4. [Screenshots](#-screenshots)
5. [Tech Stack & Versions](#-tech-stack--versions)
6. [Prerequisites](#-prerequisites)
7. [Installation & Setup](#-installation--setup)
8. [Deployment](#-deployment)
9. [Configuration](#-configuration)
10. [Project Structure](#-project-structure)
11. [Usage Guide](#-usage-guide)
12. [Algorithms](#-algorithms)
13. [Benchmark](#-benchmark)
14. [Testing](#-testing)
15. [Known Limitations & Roadmap](#-known-limitations--roadmap)
16. [Team](#-team)
17. [Acknowledgments & License](#-acknowledgments--license)

---

## 📖 About the Project

<!-- ADD: 2-3 sentences. What is MediQueue? What problem does it solve? -->
MediQueue is a scenario-driven mini-os simulator, where we designed and implemented a simplified, 
text-based operating system simulator. It demonstrates the kernel, processes, threads, and CPU scheduling by telling the story of a hospital: patients (processes) wait in a waiting room (ready queue), see a doctor (CPU), visit the laboratory (I/O device), and are discharged (terminated). A toggle switches every page between **Story View** and **OS View**.

**Learning goals**
- Understand how a scheduler picks the next ready process.
- Compare FCFS, SJF, Priority, and Round Robin on the same workload.
- See how processes alternate between CPU bursts and I/O bursts.
- Understand Process Control Blocks (PCB), Thread Control Blocks (TCB), and context switches.
- Read Gantt charts and interpret waiting, turnaround, and response times.

---

## 🔁 Story ↔ OS Mapping

<!-- EDIT: add or remove rows to match your pages -->

| Hospital (Story View) | Operating System (OS View) |
|---|---|
| Patient / Patient case | Process |
| Medical task | Thread |
| Doctor / Treatment room | CPU |
| Laboratory / Medical equipment | I/O device |
| Waiting room | Ready queue |
| Patients waiting for results | Blocked queue |
| Arrival Order | First Come, First Served (FCFS) |
| Shortest Treatment First | Shortest Job First (SJF) |
| Turn-Based Appointments | Round Robin |
| Highest Priority Care | Priority Scheduling |
| Consultation slot | Time quantum |
| Severity | Priority |
| Treatment time | Burst time |
| Patient records | Process Control Blocks (PCB) |
| Medical task records | Thread Control Blocks (TCB) |
| Nurse's notes / Hospital logs | Kernel log |
| Doctor switches | Context switches |
| Discharged | Terminated |

---

## ✨ Features

<!-- EDIT: keep what is true for your final version, delete the rest -->

- **Story / OS view toggle** on every page
- Switch between Story View and OS View on every page using the top-bar switch.
  
- **Overview (`index.html`):**
- Four schedulers: **FCFS, SJF, Round Robin, and Priority**
- Customizable **time quantum** for Round robin
- **Start / Pause / Step / Reset** controls
- **Time Machine**: a slider and Back button to rewind to any earlier time unit
- **Add Patient / Process** dialog (name, arrival, burst, severity/priority, optional parent)
- Live **ready queue**, **Gantt chart**, **PCB table**, and **kernel log**
- Computed metrics: average waiting, turnaround, response time, and context switches
- Dropdown with hover tooltips explaining each algorithm


- **Threads (`Threads.html`):**
- CPU + I/O burst simulation with **one CPU and one I/O device** running at the same time
- Ready and Blocked queue displays
- **TCB table** (thread ID, parent PID, state, program counter, stack pointer, private resources)
- Shared vs. private thread resource explanations

- **Scheduler (`Scheduler.html`):** 
- Explanations of all four algorithms
- **Experimental benchmark**: 4 algorithms × 3 workloads (CPU-heavy, I/O-heavy, balanced)
- Best result per workload automatically highlighted
- **Single-run inspector** with input dataset, CPU and I/O Gantt charts, and final metrics
- "Next run" button to step through all 12 runs

- ### Placeholder pages
- `Processes.html` and `KernelLogs.html` currently contain the page banner only.
---

## 🖼 Screenshots

<!-- ADD: put images in a docs/ folder and match the filenames -->

| Page | Preview |
|---|---|
| Overview: Story View | `docs/overview-story.png` |
| Overview: OS View | `docs/overview-os.png` |
| Gantt chart & PCB table | `docs/gantt-pcb.png` |
| Threads: CPU/I/O lanes | `docs/threads.png` |
| Benchmark table | `docs/benchmark.png` |

---

## 🛠 Tech Stack & Versions

| Layer | Technology |
|---|---|
| Markup | HTML5 |
| Styling | CSS3 (custom properties, Grid, Flexbox, `:has()`) |
| Logic | Vanilla JavaScript (ES6+) |
| Frameworks / libraries | **None** |
| Build tools / package manager | **None** |

**Minimum browser versions** (required for `:has()`, `<dialog>`, `Array.prototype.at()`, `??`):

| Browser | Minimum version |
|---|---|
| Chrome / Edge | 105 |
| Firefox | 121 |
| Safari | 15.4 |

**Optional (testing only):** Node.js 16 or newer, to run `benchmark.js` headlessly.

---

## 📋 Prerequisites

- A modern web browser
- *Optional:* [Git](https://git-scm.com/) to clone the repository
- *Optional:* one of the following to serve files locally:
  - Python 3, or
  - VS Code with the **Live Server** extension, or
  - Node.js

> ✅ **No `npm install` is needed.** The project has no dependencies.

---

## ⚙️ Installation & Setup

**1. Clone the repository**
```bash
git clone https://github.com/M8Striker-official/ProjectItec.git
cd ProjectItec
```

**2. Run it (choose one)**

**Option A: Open directly**

Double-click `index.html`, or:

```bash
# macOS
open index.html
# Linux
xdg-open index.html
# Windows (PowerShell)
start index.html
```

**Option B: Python local server** *(recommended)*

```bash
python -m http.server 8000
# or, on some systems:
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

**Option C: VS Code Live Server**

1. Install the *Live Server* extension.
2. Right-click `index.html` → **Open with Live Server**.

**Option D: Node.js static server**

```bash
npx serve .
```

---

## 🚀 Deployment

**GitHub Pages**
1. Push the project to GitHub with `index.html` at the repository root.
2. Go to **Settings → Pages**.
3. Source: **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. Leave the **Custom domain** field empty.
5. Save, then visit https://m8striker-official.github.io/ProjectItec/

**Other static hosts:** none used. The site is static, so Netlify or Vercel would also work.

---

## 🎛 Configuration

<!-- EDIT: update values if you changed them -->

| Parameter | File | Default |
|---|---|---|
| Time quantum | `index.html` input / `js/benchmark.js` (`QUANTUM`) | 2 |
| Overview tick speed | `js/script.js` | 1000 ms |
| Threads tick speed | `js/threads.js` | 800 ms |
| Priority range | `js/script.js` | 1–5 Story, 1–9 OS |
| Cache-busting version | `<script src="...?v=3">` | 3 |

---

## 📁 Project Structure

```
ProjectItec/
├── index.html          # Overview: live scheduling simulator
├── Processes.html      # Processes page (placeholder)
├── Threads.html        # Threads, TCBs, and CPU/I/O burst simulation
├── Scheduler.html      # Algorithm explanations, benchmark, run inspector
├── KernelLogs.html     # Kernel logs page (placeholder)
├── css/
│   ├── style.css       # Global theme, layout, Gantt, tables, dialog, view switch
│   └── threads.css     # Styles for the Threads page
├── js/
│   ├── script.js       # Overview simulator: schedulers, Gantt, PCB, time machine, log
│   ├── threads.js      # CPU/I/O burst simulation and TCB table
│   └── benchmark.js    # Headless simulate() engine, benchmark table, run inspector
├── images/
│   └── Medi-Logo.png   # Site logo
└── README.md
```

---

## 📘 Usage Guide

**Switch views:** use the toggle in the top bar. Unchecked is Story View, checked is OS View.

**Run a simulation (Overview):**
1. Choose a scheduling method from the dropdown (hover over each option for an explanation).
2. For Round Robin, set the time quantum.
3. Press **Start** to auto-run, or **Step** to advance one time unit. **Pause** stops it and **Reset** starts over.

**Add a patient/process:** click **+ Add patient / + Add process**, fill in the form, and click **Add**. When *Highest Priority Care / Priority* is selected, every patient needs a severity (1–5 in Story View, 1–9 in OS View). Start and Step stay disabled until all severities are filled.

**Time Machine:** drag the slider to jump to any earlier time, or click **◀ Back** to go back one time unit. Press Start or Step to continue from there.

**Threads page:** pick an algorithm, then press **Start Treatment** or **Next Step**. Watch processes move between READY, RUNNING, BLOCKED, and TERMINATED while the CPU and I/O lanes fill in.

**Benchmark and run inspector (Scheduler page):** use the workload filter and **Run benchmark** to view the results table. In **Inspect One Trial**, choose a workload and algorithm (or click **Next run ▶**) to see the input data, Gantt charts, and metrics.

---

## 🧠 Algorithms

| Algorithm | Selection rule | Preemptive? |
|---|---|---|
| FCFS | Earliest arrival goes first | No |
| SJF | Shortest burst among ready processes (ties go to earlier arrival) | No |
| Priority | Smallest priority number goes first (1 = most urgent) | No |
| Round Robin | Head of the queue runs for up to one quantum, then goes to the back | Yes (time-sliced) |

**Metric formulas**

```
Turnaround = Completion time − Arrival time
Waiting    = Turnaround − Burst time
Response   = First CPU time − Arrival time
```
A context switch is counted whenever the CPU changes from one process to a different one (idle time is ignored).
---

## 📊 Benchmark

**Rules:** 1 CPU and 1 I/O device (FIFO). Each process alternates CPU → I/O → CPU → I/O → CPU. One time unit per loop. Round Robin quantum is 2. Waiting time in the benchmark is the time spent in the ready queue.

**Workloads** (5 processes each, arrivals 0–3, priorities 1–5)
- **CPU-heavy:** long CPU bursts, very short I/O
- **I/O-heavy:** short CPU bursts, long I/O
- **Balanced:** comparable CPU and I/O bursts

**Results summary** (Round Robin quantum = 2)

| Workload | Best waiting | Best turnaround | Best response | Fewest switches | Notes |
|---|---|---|---|---|---|
| CPU-heavy | Priority (25.60) | Priority (39.40) | Round Robin (3.60) | SJF / Priority (8) | Round Robin has the worst waiting (45.00) and 33 switches because of constant time slicing. |
| I/O-heavy | SJF / Priority (1.80) | Round Robin (48.60) | SJF / Priority (1.60) | FCFS / SJF / Priority (14) | Results are close; the single I/O device is the bottleneck, so CPU utilization is only about 42%. |
| Balanced | SJF (15.80) | SJF (29.20) | Round Robin (3.60) | Priority (11) | SJF gives the best overall waiting and turnaround; Round Robin gives the quickest first response. |

**Conclusion:** SJF and Priority minimize waiting and turnaround on CPU-heavy and balanced workloads, while Round Robin gives the fastest first response at the cost of many more context switches. On I/O-heavy workloads the algorithms perform almost the same because the I/O device, not the CPU, limits throughput.

---

## ✅ Testing

**Headless run (Node.js)**

```bash
node -e "const {simulate,WORKLOADS,ALGORITHMS,QUANTUM}=require('./js/benchmark.js');
console.log(simulate(WORKLOADS[0].processes,'FCFS',QUANTUM))"
```

**Manual checklist**
- [✅] Story/OS toggle works on all pages
- [✅] Each scheduler gives the expected Gantt order
- [✅] Quantum change resets the simulation
- [✅] Add Patient validation works
- [✅] Time Machine rewinds correctly
- [✅] Threads page reaches TERMINATED for all processes
- [✅] Benchmark highlights the best values
- [✅] Layout works on tablet and phone widths

---

## ⚠️ Known Limitations & Roadmap

**Limitations** *(delete what you fix)*
- `Processes.html` and `KernelLogs.html` are placeholders.
- The Overview simulator uses one CPU burst per process, and SJF and Priority are non-preemptive there. I/O is covered on the Threads and Scheduler pages.
- The Threads page uses a fixed seed of two processes (P1, P2) and five demo threads.
- The nav label on `Threads.html` says "Priority Care Director" while other pages say "Priority Care Method".
- Data is not saved; refreshing the page resets everything.

---

## 👥 Team

**All members** contributed to documentation, HTML structure, and CSS styling.

| Name | GitHub | Role |
|---|---|---|
| Adam Crian Catungal | [@M8Striker-official](https://github.com/M8Striker-official) | Scheduler, Threads, and Benchmark (`threads.js`, `script.js`, `benchmark.js`  |
| Wilgerson Margarse | [@WilMrgsCVSU]((https://github.com/WilMrgsCVSU)) | Scheduler, Threads, Benchmark (`threads.js`, `script.js`, `benchmark.js`) |
| Denzel Dan Artisola | [@dnthings](https://github.com/dnthings) | Simulator logic (`script.js`) |

**Section:** BSIT2-5 · **Instructor:** AIZA E. BIHIS · **Term:** 2026-2027

---

## 🙏 Acknowledgments & License

**License:** [MIT / Academic use only]
