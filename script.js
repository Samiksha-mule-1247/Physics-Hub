/* PHYSICS HUB · THREE DASHBOARDS · SINGLE THEME
   Edit creator details below before presenting your project. */
const CREATOR = {
  name: "SAMIKSHA MULE",
  info: "Class XII Student · Aabasaheb kakade shevgaon"
};

const chapters = [
{title:"Rotational Dynamics",icon:"↻",intro:"Explore circular motion, rotational kinematics, torque and rolling motion.",topics:["Introduction to rotational motion","Kinematics of circular motion","Uniform circular motion and its applications","Vertical circular motion","Moment of inertia","Radius of gyration","Theorems of moment of inertia","Angular momentum","Torque and rotational dynamics","Conservation of angular momentum","Rolling motion"]},
{title:"Mechanical Properties of Fluids",icon:"◉",intro:"Understand fluids at rest and in motion, including pressure, surface tension and viscosity.",topics:["Fluids and their properties","Pressure in fluids","Pascal's law and its applications","Atmospheric pressure and barometer","Surface tension","Surface energy and angle of contact","Excess pressure in drops and bubbles","Capillarity","Viscosity and Stokes' law","Streamline and turbulent flow","Equation of continuity","Bernoulli's principle and applications"]},
{title:"Kinetic Theory of Gases and Radiation",icon:"⠿",intro:"Connect the microscopic motion of molecules with macroscopic gas properties and thermal radiation.",topics:["Molecular nature of matter","Gas laws and ideal gas equation","Assumptions of kinetic theory","Pressure exerted by a gas","Kinetic interpretation of temperature","RMS speed of gas molecules","Degrees of freedom","Law of equipartition of energy","Specific heat capacities of gases","Mean free path","Thermal radiation","Blackbody radiation","Stefan's law and Wien's law"]},
{title:"Thermodynamics",icon:"♨",intro:"Study heat, work, internal energy and the laws governing thermodynamic processes.",topics:["Thermodynamic system and surroundings","Thermal equilibrium and Zeroth law","Temperature and thermodynamic state","Internal energy and work","First law of thermodynamics","Thermodynamic processes","Isothermal process","Adiabatic process","Specific heat of gases","Reversible and irreversible processes","Heat engines","Refrigerators and heat pumps","Carnot cycle and efficiency"]},
{title:"Oscillations",icon:"〰",intro:"Explore periodic motion, simple harmonic motion, energy and oscillating systems.",topics:["Periodic and oscillatory motion","Simple harmonic motion","Displacement, velocity and acceleration in SHM","Force law for SHM","Energy in SHM","Spring-mass system","Simple pendulum","Damped oscillations","Forced oscillations","Resonance"]},
{title:"Superposition of Waves",icon:"≋",intro:"Understand wave motion, interference, beats and stationary waves in strings and pipes.",topics:["Principle of superposition","Progressive waves","Characteristics of sound waves","Reflection of waves","Interference of waves","Beats","Stationary waves","Vibrations of stretched strings","Modes of vibration in air columns","Open and closed organ pipes","Doppler effect"]},
{title:"Wave Optics",icon:"⌁",intro:"Study the wave nature of light through wavefronts, interference, diffraction and polarization.",topics:["Nature of light and wavefronts","Huygens' principle","Reflection using wavefronts","Refraction using wavefronts","Coherent sources","Young's double-slit experiment","Interference of light","Diffraction of light","Single-slit diffraction","Polarization","Malus' law","Brewster's law"]},
{title:"Electrostatics",icon:"⊕",intro:"Explore electric charges, fields, potential, capacitance and stored electrical energy.",topics:["Electric charge and its properties","Coulomb's law","Electric field and field lines","Electric dipole","Electric field due to a dipole","Electric flux","Gauss's law","Applications of Gauss's law","Electric potential","Potential due to point charges","Equipotential surfaces","Capacitors and capacitance","Combination of capacitors","Energy stored in a capacitor","Dielectrics"]},
{title:"Current Electricity",icon:"⎓",intro:"Understand electric current, resistance, circuits, cells and electrical measuring instruments.",topics:["Electric current and drift velocity","Ohm's law","Resistance and resistivity","Temperature dependence of resistance","Series and parallel combinations","Electrical energy and power","Cells and internal resistance","Combination of cells","Kirchhoff's laws","Wheatstone bridge","Meter bridge","Potentiometer and applications"]},
{title:"Magnetic Fields due to Electric Current",icon:"⊗",intro:"Study magnetic fields produced by currents and the forces acting on moving charges and conductors.",topics:["Magnetic field and magnetic force","Motion of a charged particle in a magnetic field","Biot-Savart law","Magnetic field due to a straight conductor","Ampere's circuital law","Magnetic field due to a solenoid","Force on a current-carrying conductor","Force between parallel currents","Torque on a current loop","Moving coil galvanometer","Conversion of galvanometer"]},
{title:"Magnetic Materials",icon:"◇",intro:"Explore magnetic properties of materials, magnetization and Earth's magnetic field.",topics:["Magnetic dipole","Bar magnet as an equivalent solenoid","Magnetic field lines","Magnetic field due to a bar magnet","Torque on a magnetic dipole","Magnetization and magnetic intensity","Magnetic susceptibility","Permeability","Diamagnetic materials","Paramagnetic materials","Ferromagnetic materials","Hysteresis","Earth's magnetism"]},
{title:"Electromagnetic Induction",icon:"ϟ",intro:"Understand induced emf, Faraday's laws, Lenz's law and inductance.",topics:["Magnetic flux","Electromagnetic induction","Faraday's laws of induction","Lenz's law","Motional emf","Induced electric fields","Eddy currents","Self-induction","Mutual induction","Energy stored in an inductor"]},
{title:"AC Circuits",icon:"∿",intro:"Study alternating voltage and current, reactance, impedance, resonance and transformers.",topics:["Alternating current and voltage","Peak and RMS values","AC through a resistor","AC through an inductor","AC through a capacitor","Reactance","Series LCR circuit","Impedance and phase angle","Resonance in an LCR circuit","Power in AC circuits","Power factor","Transformer"]},
{title:"Dual Nature of Radiation and Matter",icon:"光",intro:"Explore the particle and wave behaviour of radiation and matter.",topics:["Wave-particle duality","Photoelectric effect","Experimental observations of photoelectric effect","Einstein's photoelectric equation","Work function and threshold frequency","Particle nature of light","de Broglie hypothesis","de Broglie wavelength","Davisson-Germer experiment"]},
{title:"Structure of Atoms and Nuclei",icon:"◎",intro:"Study atomic models, spectra, nuclear structure, radioactivity and nuclear energy.",topics:["Thomson's atomic model","Rutherford's alpha-particle experiment","Bohr's atomic model","Radius and energy of Bohr orbits","Hydrogen spectrum","Atomic nucleus","Mass defect and binding energy","Nuclear force","Radioactivity","Radioactive decay law","Half-life and mean life","Nuclear fission","Nuclear fusion"]},
{title:"Semiconductor Devices",icon:"⌘",intro:"Understand energy bands, semiconductor materials, p-n junctions and electronic devices.",topics:["Energy bands in solids","Conductors, insulators and semiconductors","Intrinsic semiconductors","Extrinsic semiconductors","p-type and n-type semiconductors","p-n junction diode","Forward and reverse bias","V-I characteristics of diode","Rectifier","Zener diode","Transistor basics","Logic gates"]}
];

const $ = id => document.getElementById(id);
let currentChapter = 0;
let visited = JSON.parse(localStorage.getItem("phubVisited") || "{}");

$("creatorName").textContent = CREATOR.name;
$("creatorInfo").textContent = CREATOR.info;

function showScreen(id){
  document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));
  $(id).classList.add("active");
  window.scrollTo({top:0,behavior:"smooth"});
}
function renderChapters(query=""){
  const grid=$("chapterGrid"); grid.innerHTML="";
  const q=query.trim().toLowerCase();
  const found=chapters.map((c,i)=>({...c,index:i})).filter(c=>
    (c.title+" "+c.topics.join(" ")).toLowerCase().includes(q));
  if(!found.length){grid.innerHTML='<div class="empty-state">No matching chapter found. Try another search.</div>';return;}
  found.forEach(c=>{
    const card=document.createElement("button");
    card.className="chapter-card";
    card.innerHTML=`<span class="chapter-number">CHAPTER ${String(c.index+1).padStart(2,"0")}</span>
      <span class="chapter-icon">${c.icon}</span><h3>${c.title}</h3>
      <p>${c.topics.length} learning sections</p><span class="card-arrow">↗</span>`;
    card.addEventListener("click",()=>openChapter(c.index));
    grid.appendChild(card);
  });
}
function openChapter(index){
  currentChapter=index;
  const c=chapters[index];
  $("chapterEyebrow").textContent=`CHAPTER ${String(index+1).padStart(2,"0")} · MAHARASHTRA HSC`;
  $("chapterTitle").textContent=c.title;
  $("chapterIntro").textContent=c.intro;
  $("chapterSymbol").textContent=c.icon;
  renderTopicNav();
  showTopic(-1);
  showScreen("chapterScreen");
}
function renderTopicNav(){
  const c=chapters[currentChapter], nav=$("topicNav");nav.innerHTML="";
  const overview=document.createElement("button");
  overview.className="topic-link active";overview.textContent="Chapter overview";
  overview.onclick=()=>showTopic(-1);nav.appendChild(overview);
  c.topics.forEach((t,i)=>{
    const b=document.createElement("button");b.className="topic-link";b.textContent=`${String(i+1).padStart(2,"0")} · ${t}`;
    b.onclick=()=>showTopic(i);nav.appendChild(b);
  });
}
function formulaForChapter(n){
 const formulas=[
 ["Angular velocity","ω = dθ/dt","Rate of change of angular displacement."],
 ["Pressure","P = F/A","Normal force per unit area."],
 ["Ideal gas equation","PV = nRT","Equation of state for an ideal gas."],
 ["First law","Q = ΔU + W","Heat supplied equals change in internal energy plus work done by the system."],
 ["Time period","T = 2π/ω","Time taken for one complete oscillation in SHM."],
 ["Wave speed","v = fλ","Wave speed equals frequency multiplied by wavelength."],
 ["Young's fringe width","β = λD/d","For the standard double-slit arrangement."],
 ["Electric field","E = F/q","Force per unit positive test charge."],
 ["Ohm's law","V = IR","For an ohmic conductor under constant physical conditions."],
 ["Magnetic force","F = qvB sinθ","Magnitude for a charge moving in a magnetic field."],
 ["Magnetic dipole moment","μ = IA","For a current loop of area A."],
 ["Faraday's law","ε = −dΦB/dt","Induced emf is related to rate of change of magnetic flux."],
 ["Inductive reactance","XL = ωL","Reactance of an ideal inductor."],
 ["Photon energy","E = hν","Energy of a photon."],
 ["Mass-energy relation","E = mc²","Mass-energy equivalence."],
 ["Diode current","I depends on V","Use the diode V-I characteristic for circuit analysis."]
 ];
 return formulas[n];
}
function diagramForChapter(n){
 const labels=[
 ["Rotational motion","Centre","Radius","Tangent"],
 ["Fluid pressure","Liquid","Depth","Pressure"],
 ["Molecular motion","Gas molecules","Container","Random motion"],
 ["Thermodynamic system","System","Heat","Work"],
 ["Oscillation","Mean position","Amplitude","Displacement"],
 ["Wave motion","Crest","Trough","Wavelength"],
 ["Wave optics","Slit 1","Slit 2","Screen"],
 ["Electric field","Positive charge","Field lines","Direction"],
 ["Circuit","Cell","Resistor","Current"],
 ["Magnetic field","Conductor","Magnetic field","Current"],
 ["Magnetic domains","Domains","Aligned","Material"],
 ["Induction","Magnet","Coil","Induced current"],
 ["AC waveform","Voltage","Time","Cycle"],
 ["Photoelectric effect","Incident light","Metal surface","Electrons"],
 ["Atomic model","Nucleus","Orbit","Electron"],
 ["Semiconductor diode","P-region","Junction","N-region"]
 ];
 const l=labels[n];
 return `<figure class="diagram-box"><svg viewBox="0 0 620 190" role="img" aria-label="${l[0]} concept illustration">
 <defs><linearGradient id="g" x1="0" x2="1"><stop stop-color="#a78bfa"/><stop offset="1" stop-color="#67e8f9"/></linearGradient></defs>
 <path d="M35 150 H585" stroke="#59618b" stroke-width="2"/>
 <circle cx="170" cy="90" r="48" fill="#272451" stroke="url(#g)" stroke-width="3"/>
 <circle cx="170" cy="90" r="5" fill="#f5f1ff"/>
 <path d="M170 90 L218 90 M170 90 L170 42" stroke="#67e8f9" stroke-width="3"/>
 <path d="M330 42 Q390 90 330 138 M360 42 Q420 90 360 138 M390 42 Q450 90 390 138" fill="none" stroke="#a78bfa" stroke-width="2"/>
 <rect x="470" y="45" width="65" height="90" rx="8" fill="#222148" stroke="#a78bfa" stroke-width="2"/>
 <path d="M470 70 H535 M470 90 H535 M470 110 H535" stroke="#67e8f9" opacity=".7"/>
 <g fill="#eeeaff" font-size="12"><text x="115" y="165">${l[1]}</text><text x="145" y="25">${l[2]}</text><text x="465" y="160">${l[3]}</text></g>
 </svg><figcaption>Concept illustration for learning. Refer to the prescribed textbook for the exact experimental or geometrical diagram.</figcaption></figure>`;
}
function showTopic(topicIndex){
 const c=chapters[currentChapter], n=currentChapter, overview=topicIndex<0;
 document.querySelectorAll(".topic-link").forEach((b,i)=>b.classList.toggle("active",i===topicIndex+1));
 const title=overview?"Chapter overview":c.topics[topicIndex];
 $("topicEyebrow").textContent=overview?"CHAPTER INTRODUCTION":`TOPIC ${String(topicIndex+1).padStart(2,"0")} · CHAPTER ${String(n+1).padStart(2,"0")}`;
 $("topicTitle").textContent=title;
 const f=formulaForChapter(n);
 const description=overview?c.intro:`This section introduces ${title.toLowerCase()} as part of ${c.title}. Study the definition, understand the physical meaning of each quantity, note the conditions in which the principle applies, and practise the related textbook examples.`;
 const content=`
 <article class="lesson-panel">
 <h3>${overview?"What you will learn":title}</h3>
 <p>${description}</p>
 <h4>Learning points</h4>
 <ul><li>Understand the meaning and physical significance of the concept.</li><li>Identify the quantities, symbols and SI units involved.</li><li>Connect the principle with diagrams, experiments and applications.</li><li>Practise textbook examples and board-style questions.</li></ul>
 <div class="info-grid">
 <div class="info-card"><small>CONCEPT FOCUS</small><h4>${overview?"Chapter foundations":"Core idea"}</h4><p>Build understanding before memorising equations. Pay attention to definitions, assumptions and limiting conditions.</p></div>
 <div class="info-card"><small>BOARD PREPARATION</small><h4>What to practise</h4><p>Definitions, laws, labelled diagrams, derivations, units, formula-based numericals and conceptual questions.</p></div>
 </div>
 ${diagramForChapter(n)}
 <h4>Important formula / relation</h4>
 <div class="formula-box"><b>${f[0]}</b><div class="equation">${f[1]}</div><p>${f[2]} Always check the conditions and symbols in your textbook before applying it.</p></div>
 <h4>Study checklist</h4>
 <ul><li>Read the corresponding Balbharati textbook section.</li><li>Write important definitions and formula meanings in your notebook.</li><li>Practise the solved examples and exercise questions.</li><li>Revise the diagram and units.</li></ul>
 <div class="practice-box"><h4>Quick self-check</h4><p>Which is the best first step when solving a numerical from this topic?</p>
 <label><input type="radio" name="quickCheck" value="a"> Substitute numbers immediately</label>
 <label><input type="radio" name="quickCheck" value="b"> Identify the given quantities and required quantity</label>
 <label><input type="radio" name="quickCheck" value="c"> Ignore the units</label>
 <button id="checkQuick">Check answer</button><div class="answer-feedback" id="quickFeedback"></div></div>
 </article>`;
 $("lessonContent").innerHTML=content;
 $("checkQuick").onclick=()=>{
 const selected=document.querySelector('input[name="quickCheck"]:checked');
 $("quickFeedback").textContent=!selected?"Choose an answer first.":selected.value==="b"?"Correct! Identify the data and what you need to find.":"Try again. First list the given quantities and the required quantity.";
 };
 if(!overview){
  visited[`${n}-${topicIndex}`]=true;
  localStorage.setItem("phubVisited",JSON.stringify(visited));
 }
 updateProgress();
}
function updateProgress(){
 const total=chapters[currentChapter].topics.length;
 const count=chapters[currentChapter].topics.filter((_,i)=>visited[`${currentChapter}-${i}`]).length;
 const pct=Math.round(count/total*100);
 $("progressText").textContent=pct+"%";$("progressBar").style.width=pct+"%";
}
$("enterBtn").onclick=()=>{renderChapters();showScreen("libraryScreen")};
$("brandHome").onclick=e=>{e.preventDefault();showScreen("welcomeScreen")};
$("topHome").onclick=()=>showScreen("welcomeScreen");
$("backWelcome").onclick=()=>showScreen("welcomeScreen");
$("backLibrary").onclick=()=>showScreen("libraryScreen");
$("chapterSearch").addEventListener("input",e=>renderChapters(e.target.value));
$("nextChapter").onclick=()=>openChapter((currentChapter+1)%chapters.length);
renderChapters();

/* Lightweight interactive particle background */
const canvas=$("particleCanvas"),ctx=canvas.getContext("2d");
let particles=[],w=0,h=0;
function resizeCanvas(){w=canvas.width=window.innerWidth;h=canvas.height=window.innerHeight;particles=Array.from({length:Math.min(65,Math.floor(w/19))},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.28,vy:(Math.random()-.5)*.28,r:Math.random()*1.5+.5}));}
function animate(){
 ctx.clearRect(0,0,w,h);
 particles.forEach((p,i)=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;
 ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle="rgba(174,157,255,.65)";ctx.fill();
 for(let j=i+1;j<particles.length;j++){const q=particles[j],dx=p.x-q.x,dy=p.y-q.y,d=Math.hypot(dx,dy);if(d<105){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle=`rgba(130,190,245,${.11*(1-d/105)})`;ctx.stroke();}}
 });
 requestAnimationFrame(animate);
}
resizeCanvas();window.addEventListener("resize",resizeCanvas);animate();
