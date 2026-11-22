// MediQueue CPU / I/O burst and TCB demonstration.
// Each process follows CPU -> I/O -> CPU -> I/O -> CPU.
// A single CPU and a single I/O device operate concurrently.

const $ = (id) => document.getElementById(id);

// Text that shows in both views (the switch hides one of the two spans).
const two = (story, os) => `<span class="story">${story}</span><span class="os">${os}</span>`;
const storyName = (pid) => ({ P1: "Patient A", P2: "Patient B" }[pid] || pid);   // P1 -> Patient A
const nm = (pid) => two(storyName(pid), pid);
const stateWords = {                                  // state -> [story word, OS word]
  READY: ["Waiting", "READY"], RUNNING: ["In treatment", "RUNNING"],
  BLOCKED: ["Waiting for results", "BLOCKED"], TERMINATED: ["Discharged", "TERMINATED"]
};
const seedProcesses = [
  { pid: "P1", priority: 2, bursts: [{type:"CPU",time:3},{type:"IO",time:3},{type:"CPU",time:2},{type:"IO",time:2},{type:"CPU",time:2}] },
  { pid: "P2", priority: 1, bursts: [{type:"CPU",time:2},{type:"IO",time:4},{type:"CPU",time:3}] }
];
const threadSeed = [
  {tid:"T1", pid:"P1", role:"Admissions", pc:0, sp:"0x1A00", registers:"AX=0 · BX=1", stack:"Stack P1-T1"},
  {tid:"T2", pid:"P1", role:"Lab Review", pc:0, sp:"0x1B00", registers:"AX=0 · BX=2", stack:"Stack P1-T2"},
  {tid:"T3", pid:"P1", role:"Notifications", pc:0, sp:"0x1C00", registers:"AX=0 · BX=3", stack:"Stack P1-T3"},
  {tid:"T4", pid:"P2", role:"Patient Intake", pc:0, sp:"0x2A00", registers:"AX=0 · BX=4", stack:"Stack P2-T4"},
  {tid:"T5", pid:"P2", role:"Billing", pc:0, sp:"0x2B00", registers:"AX=0 · BX=5", stack:"Stack P2-T5"}
];
let processes, threads, time, cpuLog, ioLog, timer, cpuCurrent, ioCurrent, rrSlice;

function initialize() {
  if (timer) clearInterval(timer);
  timer = null; time = 0; cpuLog = []; ioLog = []; cpuCurrent = null; ioCurrent = null; rrSlice = 0;
  processes = seedProcesses.map(p => ({...p, bursts:p.bursts.map(b=>({...b})), index:0, remaining:p.bursts[0].time, state:"READY", pc:0, finished:false, readyAt:0, ioRemaining:0}));
  threads = threadSeed.map(t=>({...t,state:"READY",pc:0}));
  draw();
}
function currentBurst(p) { return p.bursts[p.index]; }
function readyList() { return processes.filter(p=>!p.finished && p.state==="READY"); }
function chooseProcess() {
  const ready = readyList();
  if (!ready.length) return null;
  const algo = $("algorithm").value;
  if (algo === "Priority") return ready.sort((a,b)=>a.priority-b.priority || a.pid.localeCompare(b.pid))[0];
  if (algo === "SJF") return ready.sort((a,b)=>currentBurst(a).time-currentBurst(b).time || a.pid.localeCompare(b.pid))[0];
  return ready.sort((a,b)=>a.readyAt-b.readyAt || a.pid.localeCompare(b.pid))[0];
}
function syncThreadStates() {
  threads.forEach(t=>{
    const p = processes.find(x=>x.pid===t.pid);
    t.state = p ? p.state : "TERMINATED";
    if (p) t.pc = p.pc;
  });
}
function tick() {
  if (processes.every(p=>p.finished)) { stop(); $("simNote").innerHTML=two("All patients have finished their treatment and laboratory visits.","All processes have completed their CPU and I/O bursts."); return; }

  // Dispatch if CPU is free.
  if (!cpuCurrent) {
    cpuCurrent = chooseProcess();
    if (cpuCurrent) { cpuCurrent.state="RUNNING"; rrSlice=0; }
  }

  // Execute one CPU time unit.
  if (cpuCurrent) {
    const p=cpuCurrent;
    p.remaining--; p.pc++; rrSlice++;
    cpuLog.push({pid:p.pid, t:time});
    if (p.remaining===0) {
      p.index++;
      if (p.index >= p.bursts.length) {
        p.finished=true; p.state="TERMINATED";
      } else {
        const next=currentBurst(p);
        if (next.type==="IO") { p.state="BLOCKED"; p.ioRemaining=next.time; }
        else { p.state="READY"; p.remaining=next.time; p.readyAt=time+1; }
      }
      cpuCurrent=null;
    } else if ($("algorithm").value==="Round Robin" && rrSlice>=Math.max(1,Number($("quantum").value)||1)) {
      p.state="READY"; p.readyAt=time+1; cpuCurrent=null;
    }
  }

  // One I/O device: an I/O burst progresses while CPU is executing.
  if (!ioCurrent) ioCurrent = processes.find(p=>!p.finished && p.state==="BLOCKED") || null;
  if (ioCurrent) {
    ioCurrent.ioRemaining--;
    ioLog.push({pid:ioCurrent.pid,t:time});
    if (ioCurrent.ioRemaining===0) {
      ioCurrent.index++;
      ioCurrent.state="READY";
      ioCurrent.remaining=currentBurst(ioCurrent).time;
      ioCurrent.readyAt=time+1;
      ioCurrent=null;
    }
  }

  time++;
  syncThreadStates();
  draw();
}
function compress(log) {
  const result=[];
  log.forEach(item=>{
    const last=result[result.length-1];
    if (last && last.pid===item.pid && last.end===item.t) last.end++;
    else result.push({pid:item.pid,start:item.t,end:item.t+1});
  });
  return result;
}
function drawLane(id, log) {
  const el=$(id), segments=compress(log);
  el.innerHTML="";
  if (!segments.length) { el.innerHTML='<span class="empty-lane">'+two("No activity yet","No activity yet")+'</span>'; return; }
  segments.forEach(s=>{
    const b=document.createElement("div");
    b.className="burst-block "+(s.pid==="IDLE"?"idle":"");
    b.style.flex=`${s.end-s.start} 0 0`;
    b.innerHTML=two(storyName(s.pid), s.pid)+` · ${s.start}-${s.end}`;
    el.appendChild(b);
  });
}
function draw() {
  $("clock").innerHTML=two(`Time: ${time}`, `t = ${time}`);
  $("cpuNow").innerHTML=cpuCurrent ? two(storyName(cpuCurrent.pid)+" in treatment", cpuCurrent.pid+" running") : two("Doctor free","CPU idle");
  $("ioNow").innerHTML=ioCurrent ? two(storyName(ioCurrent.pid)+" in laboratory", ioCurrent.pid+" I/O") : two("Laboratory free","I/O idle");
  $("readyNow").innerHTML=readyList().length ? two(readyList().map(p=>storyName(p.pid)).join(", "), readyList().map(p=>p.pid).join(", ")) : "—";
  { const b=processes.filter(p=>p.state==="BLOCKED");
    $("blockedNow").innerHTML=b.length ? two(b.map(p=>`${storyName(p.pid)} (${p.ioRemaining})`).join(", "), b.map(p=>`${p.pid} (${p.ioRemaining})`).join(", ")) : "—"; }
  drawLane("cpuTimeline",cpuLog); drawLane("ioTimeline",ioLog);
  $("tcbBody").innerHTML=threads.map(t=>{
    const stateClass=t.state.toLowerCase();
    return `<tr><td><b>${t.tid}</b><small>${t.role}</small></td><td>${nm(t.pid)}</td><td><span class="thread-state ${stateClass}">${two(...stateWords[t.state])}</span></td><td>${t.pc}</td><td>${t.sp}</td><td>Registers: ${t.registers}<br>PC: ${t.pc}<br>${t.stack}</td></tr>`;
  }).join("");
  $("startBtn").disabled=processes.every(p=>p.finished);
  $("stepBtn").disabled=processes.every(p=>p.finished);
}
function start() {
  if (timer) return;
  if (processes.every(p=>p.finished)) return;
  timer=setInterval(tick,800);
}
function stop() { if(timer) clearInterval(timer); timer=null; }
$("startBtn").addEventListener("click",start);
$("stepBtn").addEventListener("click",()=>{stop();tick();});
$("resetBtn").addEventListener("click",()=>{stop();initialize();});
$("algorithm").addEventListener("change",()=>{ if(time===0) draw(); });
$("viewSwitch").addEventListener("change",e=>document.body.classList.toggle("os-view",e.target.checked));
initialize();
