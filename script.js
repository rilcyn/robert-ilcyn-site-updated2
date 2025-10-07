// Canvas particle network animation
const canvas = document.getElementById('constellation');
const ctx = canvas.getContext('2d');
let W, H, points;

function resize(){
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
  points = Array.from({length: Math.min(120, Math.floor(W*H/12000))}, () => ({
    x: Math.random()*W, y: Math.random()*H,
    vx: (Math.random()-.5)*0.6, vy:(Math.random()-.5)*0.6
  }));
}
resize();
window.addEventListener('resize', resize);

function step(){
  ctx.clearRect(0,0,W,H);
  for(const p of points){
    p.x += p.vx; p.y += p.vy;
    if(p.x<0||p.x>W) p.vx*=-1;
    if(p.y<0||p.y>H) p.vy*=-1;
    ctx.fillStyle = 'rgba(170,200,255,.8)';
    ctx.fillRect(p.x, p.y, 1.5, 1.5);
  }
  // connections
  for(let i=0;i<points.length;i++){
    for(let j=i+1;j<points.length;j++){
      const a=points[i], b=points[j];
      const dx=a.x-b.x, dy=a.y-b.y;
      const d2 = dx*dx+dy*dy;
      if(d2<120*120){
        ctx.strokeStyle = 'rgba(120,190,255,'+ (1 - d2/14400) +')';
        ctx.lineWidth = 0.5;
        ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
      }
    }
  }
  requestAnimationFrame(step);
}
step();

// Typewriter headline
const lines = [
  "I like solving hard problems with code.",
  "Security is everyone's job — I make it easy.",
  "Measure. Improve. Repeat."
];
let li=0, ci=0, del=false;
const el = document.getElementById('typer');
const caret = document.querySelector('.caret');

function type(){
  const line = lines[li];
  if(!del){
    ci++;
    if(ci === line.length+1){ del = true; setTimeout(type, 900); return; }
  }else{
    ci--;
    if(ci === 0){ del=false; li=(li+1)%lines.length; }
  }
  el.textContent = line.slice(0, ci);
  setTimeout(type, del?40:70);
}
type();

// Scroll reveal
const io = new IntersectionObserver(entries => {
  for(const e of entries){
    if(e.isIntersecting){ e.target.classList.add('shown'); io.unobserve(e.target); }
  }
}, {threshold: .2});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// Animated rotating code samples
const samples = [
`# anomaly_detector.py
import re, sys
from collections import deque

WINDOW = 2000
patterns = [
  (re.compile(r"Failed password"), "auth_fail"),
  (re.compile(r"nmap.*scan"), "possible_port_scan"),
]

def tail(stream):
  dq = deque(maxlen=WINDOW)
  for line in stream:
    dq.append(line)
    for rx, name in patterns:
      if rx.search(line):
        print(f"[ALERT] {name}: {line.strip()}")

if __name__ == "__main__":
  with open("system.log") as f:
    tail(f)`,
`# quick_dns_check.py
import socket, time

def check(hosts):
  t0 = time.time()
  for h in hosts:
    ip = socket.gethostbyname(h)
    print(f"{h} -> {ip}")
  print("done in", round(time.time()-t0, 3), "s")

check(["verizon.com","google.com","github.com"])`,
`// tiny-metrics.js
export function metrics(){
  const t = performance.timing;
  const p50 = t.domInteractive - t.navigationStart;
  const p90 = t.loadEventEnd - t.navigationStart;
  return {p50, p90};
}

console.log(metrics());`
];

const codeEl = document.getElementById('codeblock');
let si = 0;
function cycle(){
  codeEl.textContent = samples[si];
  si = (si+1) % samples.length;
}
cycle();
setInterval(cycle, 5000);

// footer year
document.getElementById('year').textContent = new Date().getFullYear();
