const menuToggle=document.querySelector(".menu-toggle");
const nav=document.querySelector(".nav");
if(menuToggle&&nav){
  menuToggle.addEventListener("click",()=>{
    const open=nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded",String(open));
    menuToggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");
    menuToggle.textContent=open?"×":"☰";
  });
  nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
    nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");
    menuToggle.setAttribute("aria-label","Open navigation");menuToggle.textContent="☰";
  }));
}

// Project gallery filtering
const projectFilter=document.querySelector("#project-filter");
const projectCards=[...document.querySelectorAll(".interactive-card")];
projectFilter?.addEventListener("change",()=>{
  projectCards.forEach(card=>card.hidden=projectFilter.value!=="all"&&card.dataset.category!==projectFilter.value);
});


// Project tabs: show one complete project at a time.
const projectTabs=[...document.querySelectorAll(".project-tab")];
const projectPanels={drone:document.querySelector("#drone-media"),lamp:document.querySelector("#study-lamp"),boat:document.querySelector("#boat-project")};
function activateProjectTab(name){
  projectTabs.forEach(tab=>{const active=tab.dataset.tab===name;tab.classList.toggle("active",active);tab.setAttribute("aria-selected",String(active));});
  Object.entries(projectPanels).forEach(([key,panel])=>{if(panel)panel.hidden=key!==name;});
}
projectTabs.forEach(tab=>tab.addEventListener("click",()=>activateProjectTab(tab.dataset.tab)));
activateProjectTab("drone");

// Small tactile feedback for clickable controls.
document.querySelectorAll("button,.button,.project-tab").forEach(control=>{
  control.addEventListener("click",()=>{control.classList.remove("is-clicked");void control.offsetWidth;control.classList.add("is-clicked");window.setTimeout(()=>control.classList.remove("is-clicked"),260);});
});

// Project detail pop-ups
const projectInfo={
 drone:{kicker:"ATTEMPT A / FLIGHT EXPERIMENT",title:"Exploring flight",description:"The first prototype reused motors, a circuit board and a remote controller from an old RC toy car. Lightweight plastic pieces were used to explore possible propeller designs. The prototype did not achieve lift.",points:["Reused components from an existing toy car.","Experimented with different arrangements.","The result highlighted the need for further investigation."]},
 boat:{kicker:"ATTEMPT B / WORKING PROTOTYPE",title:"The remote-controlled boat",description:"After the drone attempt, the components were repurposed for a boat. The reused motors and control system produced a prototype that operated on water.",points:["Retained the available remote-control system.","Adapted the design to a different application.","Turned the earlier attempt into a working water-based prototype."]},
 lamp:{kicker:"PROJECT 02 / SUSTAINABLE DESIGN",title:"Recycled-material study lamp",description:"I built a study lamp from plastic materials, LEDs and other recyclable items for the Earth Day Plastic Recycling Challenge for Young People in Ghana. The project placed third.",points:["Used reused plastic materials and recyclable items.","Integrated LEDs to create a functional study lamp.","Placed third in the competition, with a certificate dated 1 June 2023."]}
};
const dialog=document.querySelector("#project-dialog");
function openProject(card){
 const info=projectInfo[card.dataset.project];if(!info||!dialog)return;
 document.querySelector("#dialog-kicker").textContent=info.kicker;
 document.querySelector("#dialog-title").textContent=info.title;
 document.querySelector("#dialog-description").textContent=info.description;
 const list=document.querySelector("#dialog-points");
 list.replaceChildren(...info.points.map(point=>{const li=document.createElement("li");li.textContent=point;return li;}));
 dialog.showModal();
}
projectCards.forEach(card=>{
 card.addEventListener("click",()=>openProject(card));
 card.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();openProject(card);}});
});
document.querySelector(".dialog-close")?.addEventListener("click",()=>dialog.close());
dialog?.addEventListener("click",event=>{if(event.target===dialog)dialog.close();});

// Dark/light theme
const themeToggle=document.querySelector(".theme-toggle");
if(localStorage.getItem("manuel-tech-theme")==="light")document.body.classList.add("light-theme");
function updateTheme(){const light=document.body.classList.contains("light-theme");themeToggle.textContent=light?"☾":"☀";themeToggle.setAttribute("aria-label",light?"Switch to dark theme":"Switch to light theme");}
if(themeToggle){updateTheme();themeToggle.addEventListener("click",()=>{
 document.body.classList.toggle("light-theme");
 localStorage.setItem("manuel-tech-theme",document.body.classList.contains("light-theme")?"light":"dark");updateTheme();
});}

// Scroll reveal effects
const revealTargets=document.querySelectorAll(".project-card,.timeline-item,.lesson-points>div,.next-panel,.contact-form");
revealTargets.forEach(item=>item.classList.add("reveal"));
if("IntersectionObserver"in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}
 }),{threshold:.12});
 revealTargets.forEach(item=>observer.observe(item));
}else revealTargets.forEach(item=>item.classList.add("visible"));

// Contact form: replace placeholder with your real email address before publishing.
const CONTACT_EMAIL="your-email@example.com";
document.querySelector("#contact-form")?.addEventListener("submit",event=>{
 event.preventDefault();
 if(CONTACT_EMAIL==="your-email@example.com"){alert("Before publishing, open script.js and replace CONTACT_EMAIL with your preferred email address.");return;}
 const data=new FormData(event.currentTarget);
 const subject=encodeURIComponent(`Message from ${data.get("name")} — Manuel's Tech Lab`);
 const body=encodeURIComponent(`Name: ${data.get("name")}\nReply email: ${data.get("email")}\n\n${data.get("message")}`);
 window.location.href=`mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});

// Project FAQ assistant: scripted answers, not a connected generative AI service.
const launcher=document.querySelector("#chat-launcher"),panel=document.querySelector("#chat-panel");
launcher?.addEventListener("click",()=>panel.hidden=!panel.hidden);
document.querySelector("#chat-close")?.addEventListener("click",()=>panel.hidden=true);
const messages=document.querySelector("#chat-messages"),input=document.querySelector("#chat-input");
function addMessage(text,kind){const p=document.createElement("p");p.className=kind;p.textContent=text;messages.append(p);messages.scrollTop=messages.scrollHeight;}
function answer(q){
 if(/drone|fly|flight|propeller/.test(q))return "The drone prototype reused RC car components and lightweight plastic propeller experiments, but it did not achieve lift.";
 if(/boat|water|float/.test(q))return "The boat reused the motors and remote-control system. It became a working prototype that operated on water.";
 if(/lamp|light|led|recycl/.test(q))return "Manuel built a study lamp using plastic materials, LEDs and recyclable items. The project placed third in the Earth Day Plastic Recycling Challenge for Young People in Ghana.";
 if(/parts|component|motor|circuit|controller/.test(q))return "The project reused motors, a circuit board and a remote controller from an old RC toy car.";
 if(/process|step|method|build/.test(q))return "The process was to investigate the parts, prototype an idea, evaluate the result and adapt the design.";
 if(/learn|lesson|failure/.test(q))return "The project encouraged resourcefulness, iteration and adaptability. An unsuccessful prototype can still provide useful information.";
 if(/who|manuel|author/.test(q))return "This is Manuel's student engineering project website, documenting experiments and learning.";
 return "I can answer questions about the drone, RC boat, reused components, engineering process and lessons learned.";
}
document.querySelector("#chat-form")?.addEventListener("submit",event=>{
 event.preventDefault();const q=input.value.trim();if(!q)return;
 addMessage(q,"user-message");addMessage(answer(q.toLowerCase()),"bot-message");input.value="";
});

// Rotate through the supplied project banners in the Build. Test. Learn. Rebuild. panel.
(()=>{
 const slides=[...document.querySelectorAll(".banner-slide")];
 const current=document.querySelector("#banner-current");
 if(slides.length<2)return;
 let active=0;
 window.setInterval(()=>{
   slides[active].classList.remove("active");
   active=(active+1)%slides.length;
   slides[active].classList.add("active");
   if(current)current.textContent=String(active+1).padStart(2,"0");
   const progress=document.querySelector(".banner-progress span");
   if(progress){progress.style.animation="none";void progress.offsetWidth;progress.style.animation="banner-progress 6s linear infinite";}
 },6000);
})();
