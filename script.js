/*
  CUSTOMISE YOUR INVITATION HERE.
  Dates use YYYY-MM-DD. Leave a value blank until confirmed.
  Replace photo placeholder panels with your own image URLs if desired.
*/
const INVITE = {
  couple: "Amit & Ayusha",
  weddingDate: "",       // e.g. "2027-02-14"
  weddingTime: "",       // e.g. "11:30 AM"
  venueName: "",
  venueAddress: "",
  mapsQuery: "",
  groomHaladDate: "",
  groomHaladVenue: "",
  brideHaladDate: "",
  brideHaladVenue: "",
  weddingVenue: "",
  galleryCaptions: [
    "he still looks at her like this",
    "even the streetlights were jealous",
    "her laugh, his favourite sound",
    "forehead to forehead, always",
    "warm hands, warmer hearts",
    "and the sun stood still"
  ],
  galleryPhotos: [] // Optional image URLs, in the same order as captions
};

const $ = (id) => document.getElementById(id);
let language = "en";
let envelopeOpened = false;
let photoIndex = 0;

function setText(id, value, fallback) { const el=$(id); if(el) el.textContent = value || fallback; }
function formatDate(dateString, options={weekday:"long",day:"numeric",month:"long",year:"numeric"}) {
  if(!dateString) return "";
  const d = new Date(dateString+"T12:00:00");
  return new Intl.DateTimeFormat("en-IN",options).format(d);
}
function setupDetails() {
  const date = INVITE.weddingDate;
  setText("dateDay", date ? formatDate(date,{weekday:"long"}).toUpperCase() : "YOUR WEDDING DATE");
  setText("dateFull", date ? formatDate(date) : "Add your wedding date");
  setText("dateTime", INVITE.weddingTime || "Muhurta time to be announced");
  setText("eventDate", date ? formatDate(date).toUpperCase() : "WEDDING DATE TO BE ANNOUNCED");
  setText("weddingDateMeta", INVITE.weddingTime || "Muhurta to be announced");
  setText("weddingVenueMeta", INVITE.weddingVenue || "Venue to be announced");
  setText("groomHaladDate", INVITE.groomHaladDate || "Date to be announced");
  setText("groomHaladVenue", INVITE.groomHaladVenue || "Venue to be announced");
  setText("brideHaladDate", INVITE.brideHaladDate || "Date to be announced");
  setText("brideHaladVenue", INVITE.brideHaladVenue || "Venue to be announced");
  setText("venueName", INVITE.venueName || "Venue name to be announced");
  setText("venueAddress", INVITE.venueAddress || "Add your wedding venue address in script.js");
  setText("footerDate", date ? `${formatDate(date).toUpperCase()} · AMIT & AYUSHA` : "AMIT & AYUSHA · WITH LOVE");
  const q = encodeURIComponent(INVITE.mapsQuery || INVITE.venueAddress || INVITE.venueName || "wedding venue");
  $("mapsLink").href = `https://www.google.com/maps/search/?api=1&query=${q}`;
  $("directionsLink").href = `https://www.google.com/maps/dir/?api=1&destination=${q}`;
  if(date) {
    const start = new Date(date+"T10:00:00");
    const end = new Date(start.getTime()+4*60*60*1000);
    const fmt = d => d.toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,"");
    $("calendarLink").href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent("Amit & Ayusha — Wedding")}&dates=${fmt(start)}/${fmt(end)}&details=${encodeURIComponent("Join us to celebrate the wedding of Amit & Ayusha.")}&location=${q}`;
  } else {
    $("calendarLink").addEventListener("click", e => { e.preventDefault(); alert("Add your wedding date in script.js to enable the calendar link."); }, {once:true});
  }
}

function openInvite() {
  if(envelopeOpened) { document.querySelector("#hero").scrollIntoView({behavior:"smooth"}); return; }
  envelopeOpened = true;
  $("envelope").classList.add("open");
  $("enterButton").classList.add("visible");
  $("tapHint").style.opacity = "0";
  setTimeout(()=>document.querySelector("#hero").scrollIntoView({behavior:"smooth"}),1100);
}
$("envelope").addEventListener("click", openInvite);
$("envelope").addEventListener("keydown", e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openInvite();}});
$("enterButton").addEventListener("click", openInvite);

// Gold scratch-to-reveal effect
(function scratchCard(){
  const canvas=$("scratchCanvas"), ctx=canvas.getContext("2d");
  function draw(){
    const rect=canvas.getBoundingClientRect(), dpr=window.devicePixelRatio||1;
    canvas.width=rect.width*dpr; canvas.height=rect.height*dpr; ctx.scale(dpr,dpr);
    const g=ctx.createLinearGradient(0,0,rect.width,rect.height);
    g.addColorStop(0,"#b28b50");g.addColorStop(.35,"#e6d2a5");g.addColorStop(.62,"#c29b5e");g.addColorStop(1,"#8d6b3e");
    ctx.fillStyle=g;ctx.fillRect(0,0,rect.width,rect.height);
    ctx.strokeStyle="#f6e6c2";ctx.lineWidth=1;
    for(let x=-rect.height;x<rect.width;x+=18){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+rect.height,rect.height);ctx.stroke();}
    ctx.fillStyle="#725735";ctx.font="10px DM Sans";ctx.textAlign="center";ctx.fillText("✦  SCRATCH HERE  ✦",rect.width/2,rect.height/2);
  }
  let drawing=false;
  function point(e){const r=canvas.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top};}
  canvas.addEventListener("pointerdown",e=>{drawing=true;canvas.setPointerCapture(e.pointerId);});
  canvas.addEventListener("pointermove",e=>{if(!drawing)return;const p=point(e);ctx.globalCompositeOperation="destination-out";ctx.beginPath();ctx.arc(p.x,p.y,22,0,Math.PI*2);ctx.fill();});
  ["pointerup","pointercancel","lostpointercapture"].forEach(ev=>canvas.addEventListener(ev,()=>drawing=false));
  draw();window.addEventListener("resize",draw);
})();

function countdown(){
  if(!INVITE.weddingDate){["days","hours","minutes","seconds"].forEach(id=>setText(id,"00"));return;}
  const target=new Date(INVITE.weddingDate+"T"+(INVITE.weddingTime?to24(INVITE.weddingTime):"10:00")+":00").getTime();
  let diff=Math.max(0,target-Date.now());
  const vals=[Math.floor(diff/86400000),Math.floor(diff/3600000)%24,Math.floor(diff/60000)%60,Math.floor(diff/1000)%60];
  ["days","hours","minutes","seconds"].forEach((id,i)=>setText(id,String(vals[i]).padStart(2,"0")));
}
function to24(t){const m=t.match(/(\d{1,2}):?(\d{2})?\s*(AM|PM)/i);if(!m)return"10:00";let h=+m[1],min=+(m[2]||0);if(m[3].toUpperCase()==="PM"&&h<12)h+=12;if(m[3].toUpperCase()==="AM"&&h===12)h=0;return`${String(h).padStart(2,"0")}:${String(min).padStart(2,"0")}`;}
setupDetails();countdown();setInterval(countdown,1000);

// Then & Now slider
$("compareRange").addEventListener("input",e=>{
  const v=e.target.value;
  $("compareAfter").style.clipPath=`inset(0 0 0 ${v}%)`;
  $("compareLine").style.left=v+"%";
});

// Album pages
function renderPhoto(){
  const caption=INVITE.galleryCaptions[photoIndex%INVITE.galleryCaptions.length];
  $("modalCount").textContent=`${String(photoIndex+1).padStart(2,"0")} / ${String(INVITE.galleryCaptions.length).padStart(2,"0")}`;
  $("photoCaption").textContent=caption;
  const url=INVITE.galleryPhotos[photoIndex];
  const ph=$("photoPlaceholder");
  if(url){ph.style.background=`center/cover no-repeat url("${url}")`;ph.textContent="";}
  else{ph.style.background="linear-gradient(135deg,#c8b89d,#e8ddc9,#9b876b)";ph.textContent="ADD YOUR PHOTO";}
}
$("openAlbum").addEventListener("click",()=>{$("albumModal").classList.add("show");$("albumModal").setAttribute("aria-hidden","false");$("albumCover").classList.add("opened");renderPhoto();});
function closeAlbum(){$("albumModal").classList.remove("show");$("albumModal").setAttribute("aria-hidden","true");$("albumCover").classList.remove("opened");}
$("closeAlbum").addEventListener("click",closeAlbum);
$("albumModal").addEventListener("click",e=>{if(e.target===$("albumModal"))closeAlbum();});
$("nextPhoto").addEventListener("click",()=>{photoIndex=(photoIndex+1)%INVITE.galleryCaptions.length;renderPhoto();});
$("prevPhoto").addEventListener("click",()=>{photoIndex=(photoIndex-1+INVITE.galleryCaptions.length)%INVITE.galleryCaptions.length;renderPhoto();});

// Bilingual copy toggle. English mirrors the reference; Marathi copy is supplied for key invitation text.
$("langToggle").addEventListener("click",()=>{
  language=language==="en"?"mr":"en";
  $("langToggle").textContent=language==="en"?"मराठी":"English";
  document.documentElement.lang=language;
  document.querySelectorAll("[data-en][data-mr]").forEach(el=>{
    el.innerHTML=el.dataset[language];
  });
});
