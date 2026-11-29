// Wedding details are intentionally kept in one place for easy editing.
const WEDDING = {
  couple: "Amit & Ayusha",
  date: "", // Add the confirmed wedding date/time in ISO format
  dateLabel: "Wedding date to be announced",
  revealedDate: "Coming soon",
  year: "—",
  calendarTitle: "Amit & Ayusha — Wedding",
  calendarLocation: "Wedding venue to be announced",
  mapUrl: "https://maps.google.com"
};

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

// Decorative hanging photo medallions, matching the reference's side garlands.
["#leftGarland", "#rightGarland"].forEach(sel => {
  const host = $(sel);
  for (let i = 0; i < 7; i++) {
    const medallion = document.createElement("span");
    medallion.style.animationDelay = `${i * 0.15}s`;
    host.appendChild(medallion);
  }
});

// Opening envelope.
$("#openInvitation").addEventListener("click", () => {
  $("#opening").classList.add("opened");
  setTimeout(() => $("#hero").scrollIntoView({behavior:"smooth"}), 500);
});

// Language toggle: all marked copy switches without changing the design.
let language = "en";
$("#languageSwitch").addEventListener("click", () => {
  language = language === "en" ? "mr" : "en";
  document.documentElement.lang = language === "en" ? "en" : "mr";
  $$("[data-en][data-mr]").forEach(el => {
    el.textContent = el.dataset[language];
  });
  $("#languageSwitch").textContent = language === "en" ? "मराठी" : "English";
});

// Soft ambient sound is opt-in; no autoplay.
let audioContext = null, oscillator = null, gain = null;
$("#soundSwitch").addEventListener("click", async () => {
  try {
    if (oscillator) {
      gain.gain.setTargetAtTime(0, audioContext.currentTime, .15);
      oscillator.stop(audioContext.currentTime + .6);
      oscillator = null;
      $("#soundSwitch").classList.remove("active");
      return;
    }
    audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
    oscillator = audioContext.createOscillator();
    gain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = 174.6;
    gain.gain.value = 0.012;
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start();
    $("#soundSwitch").classList.add("active");
  } catch(e) { console.warn("Audio is unavailable in this browser.", e); }
});

// Scratch-to-reveal card.
const canvas = $("#scratchCanvas"), ctx = canvas.getContext("2d");
let scratching = false, cleared = false;
function paintScratch() {
  const box = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(box.width * ratio);
  canvas.height = Math.round(box.height * ratio);
  ctx.setTransform(ratio,0,0,ratio,0,0);
  const g = ctx.createLinearGradient(0,0,box.width,box.height);
  g.addColorStop(0,"#f1dba5"); g.addColorStop(.45,"#b58a4d"); g.addColorStop(1,"#e8cd8d");
  ctx.fillStyle = g; ctx.fillRect(0,0,box.width,box.height);
  ctx.fillStyle = "rgba(82,45,55,.82)";
  ctx.font = "italic 27px Georgia"; ctx.textAlign = "center";
  ctx.fillText("Scratch here",box.width/2,box.height/2);
  ctx.font = "12px Georgia"; ctx.fillText("✦  reveal our special day  ✦",box.width/2,box.height/2+25);
}
function scratch(e) {
  if (!scratching || cleared) return;
  const r = canvas.getBoundingClientRect();
  const x = (e.clientX ?? e.touches?.[0]?.clientX) - r.left;
  const y = (e.clientY ?? e.touches?.[0]?.clientY) - r.top;
  ctx.globalCompositeOperation = "destination-out";
  ctx.beginPath(); ctx.arc(x,y,22,0,Math.PI*2); ctx.fill();
  if (Math.random() < .08) {
    const pixels = ctx.getImageData(0,0,canvas.width,canvas.height).data;
    let transparent = 0;
    for(let i=3;i<pixels.length;i+=32) if(pixels[i] < 20) transparent++;
    if(transparent > pixels.length/32*.42) {
      cleared = true; canvas.style.transition = "opacity .7s"; canvas.style.opacity = "0";
      setTimeout(()=>canvas.remove(),750);
    }
  }
}
canvas.addEventListener("pointerdown", e => { scratching=true; canvas.setPointerCapture(e.pointerId); scratch(e); });
canvas.addEventListener("pointermove", scratch);
["pointerup","pointercancel","pointerleave"].forEach(ev=>canvas.addEventListener(ev,()=>scratching=false));
paintScratch(); window.addEventListener("resize",()=>{if(!cleared)paintScratch()});
$("#revealedDate").textContent = WEDDING.revealedDate;
$("#revealedYear").textContent = WEDDING.year;
$("#eventDateText").textContent = WEDDING.dateLabel;

// Countdown.
function updateCountdown() {
  if (!WEDDING.date) { ["days","hours","minutes","seconds"].forEach(id => $("#"+id).textContent = "—"); return; }
  const diff = Math.max(0, new Date(WEDDING.date).getTime() - Date.now());
  const vals = [
    Math.floor(diff/86400000),
    Math.floor(diff/3600000)%24,
    Math.floor(diff/60000)%60,
    Math.floor(diff/1000)%60
  ];
  ["days","hours","minutes","seconds"].forEach((id,i)=>$("#"+id).textContent=String(vals[i]).padStart(i===0?3:2,"0"));
}
updateCountdown(); setInterval(updateCountdown,1000);

// Google Calendar event link.
$("#calendarButton").addEventListener("click",()=>{
  if (!WEDDING.date) { alert("Please add the confirmed wedding date and time in script.js first."); return; }
  const start = new Date(WEDDING.date);
  const end = new Date(start.getTime()+4*60*60*1000);
  const fmt = d => d.toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,"");
  const url = new URL("https://calendar.google.com/calendar/render");
  url.searchParams.set("action","TEMPLATE");
  url.searchParams.set("text",WEDDING.calendarTitle);
  url.searchParams.set("dates",`${fmt(start)}/${fmt(end)}`);
  url.searchParams.set("location",WEDDING.calendarLocation);
  window.open(url.toString(),"_blank","noopener");
});

// Before/after comparison slider.
const range = $("#compareRange");
function updateCompare() {
  const v = range.value;
  $(".after-image").style.clipPath = `inset(0 0 0 ${v}%)`;
  $("#compareDivider").style.left = `${v}%`;
}
range.addEventListener("input",updateCompare); updateCompare();

// Photo album page-turner. Replace these captions and image slots with your photographs.
const album = [
  ["he still looks at her like this","even the streetlights were jealous"],
  ["her laugh, his favourite sound","forehead to forehead, always"],
  ["warm hands, warmer hearts","and the sun stood still"],
  ["home is right here","on top of the world, together"],
  ["these hands, for a lifetime","my favourite place is next to you"]
];
let page = 0;
function renderPage() {
  const [a,b] = album[page];
  $("#albumPhotos").innerHTML = `
    <figure class="polaroid"><div class="album-photo photo-placeholder"><span>PHOTO ${String(page*2+1).padStart(2,"0")}</span><small>Add your photo</small></div><figcaption>${a}</figcaption></figure>
    <figure class="polaroid"><div class="album-photo photo-placeholder"><span>PHOTO ${String(page*2+2).padStart(2,"0")}</span><small>Add your photo</small></div><figcaption>${b}</figcaption></figure>`;
  $("#pageCounter").textContent = `${String(page+1).padStart(2,"0")} / 05`;
  $("#albumPageText").textContent = `${page+1} / 5`;
  $("#prevPage").disabled = page===0;
  $("#nextPage").textContent = page===album.length-1 ? "Back to first ↺" : "Next page ›";
  $("#albumPage").animate([{transform:"rotateY(-7deg)",opacity:.5},{transform:"rotateY(0)",opacity:1}],{duration:450,easing:"ease-out"});
}
$("#prevPage").addEventListener("click",()=>{if(page>0){page--;renderPage();}});
$("#nextPage").addEventListener("click",()=>{page=(page+1)%album.length;renderPage();});
renderPage();

$("#mapLink").href = WEDDING.mapUrl;
