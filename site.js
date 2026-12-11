/* Ponharish Kumar J — shared behaviour */
(function(){
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- patent data (from published Indian patent applications) ---------- */
  var P = [
    {no:'202641141852', dt:'Dec 2026', cat:'Sustainability', c:'#00a37a',
     t:'System and Method for Identifying Polymers of Carbon-Pigmented Plastic Articles by Pigment EPR',
     s:'Sorts black e-waste plastics by polymer by reading the carbon black itself.',
     d:['Black plastics are a large share of e-waste, and after density separation HIPS, ABS, PC/ABS and PC still sink together. Near-infrared sorting fails because carbon black absorbs almost all NIR light, and mid-infrared, terahertz and Raman methods read only the outermost micrometres, which paint, dust and ageing distort.',
        'The carbon black becomes the sensor. Its EPR signal broadens with the local oxygen level, so when the gas at an article’s surface is switched, for example from air to nitrogen, the oxygen front moving inward reveals the polymer, not the pigment. Measuring heads along a conveyor tunnel take EPR spectra over time, each floating on its own nitrogen film, with resonators whose sensitivity decays with depth at a rate set by the conductor period, so depth information comes without a field gradient.',
        'A diffusion model fitted to the spectra gives each article’s oxygen transport coefficient, with gain, offset and pigment response fitted as free parameters so pigment grade and thickness don’t matter. Optional gated NIR heating adds the activation energy of diffusion as a second fingerprint, and unreliable articles are set aside for manual sorting rather than misassigned.'],
     w:'Dr. Kavitha Sambasivam, Deepak R, Eraiyanbu B, Vasunthra Thamarai'},
    {no:'202641141850', dt:'4 Dec 2026', cat:'Instrumentation', c:'#00a37a',
     t:'Pressure-Clamped Apparatus for Characterizing Interfacial Detachment of Fine Powders Using Modulated Body Force',
     s:'Turns the centuries-old “does it float?” test for fine powders into a mass-calibrated measurement.',
     d:['Bhasma-class calcined mineral powders are judged by sprinkling them on still water and accepting them if they float, a test that is subjective and gives no number. A Langmuir-type trough can compress a powder layer and track how its area shrinks, but it can’t tell particles that leave the surface from a layer that only folds or stacks.',
        'This apparatus holds the layer at a fixed surface pressure in a closed loop and measures how fast its area shrinks. Below the depth reached by surface folds, a magnetic or acoustic body force is switched on and off. Detached particles follow the modulated force while attached folds and the liquid largely don’t, and the detector reads only the signal synchronous with the modulation, rejecting convection, stray light and drift. A collector on a mass sensor keeps the signal in real mass units.',
        'At each held pressure, one ratio, detached-mass flux divided by areal mass density times area-loss rate, classifies the layer’s behaviour. Because both rates are measured at the same pressure, calibration errors cancel. It applies to any fine powder whose surface behaviour matters, such as pigments, flotation feeds and pharmaceutical powders.'],
     w:'Veerapu Goutham, Gopinath Palanisamy, Dhanish Ram, Aastha Singla'},
    {no:'202641140788', dt:'27 Nov 2026', cat:'Instrumentation', c:'#00a37a',
     t:'Fault Identification System for a Commutated Multi-Path Network Using Affine Path Reassignment',
     s:'Finds the faulty switch inside an RF or power circuit using only its input and output pins.',
     d:['Many RF and power circuits, such as N-path filters and mixers, magnet-free circulators, time-interleaved samplers and multiphase converters, are built from identical paths that take turns in a fast cycle. When one degrades, its mismatch shows up only as spurious tones that blend every path, and because each path always sits in the same time slot, a bad switch and a bad clock edge look identical.',
        'A small index mapper added to the clock-phase generator reassigns path n to slot (a·n + b) mod N, with a coprime to N, so every path is still used once per cycle and the circuit keeps working normally. A fault in a path moves with the path when the assignment changes, while a fault in a time slot stays put. Changing the multiplier and offset gives enough equations to estimate a deviation for every path and slot, and the circuit’s own mismatch acts as the reference, so cables and detectors need no calibration.',
        'In simulation, faults as small as a 20% rise in switch on-resistance, a 3% loss of capacitance or a 3 ps clock-edge error were located correctly in 95 to 99% of cases, against at most 50% with the normal fixed order.'],
     w:'Dr. Hemanta Kumar Sahu, Yugendran, Sricharan'},
    {no:'202641140786', dt:'27 Nov 2026', cat:'Smart Buildings', c:'#2f6bff',
     t:'Non-Galvanic Supply Outage Detection Apparatus Using Spatial Field Transition Matching',
     s:'A wall-mounted emergency light that can tell a real power cut from someone switching off the lamp.',
     d:['Emergency lights that aren’t wired in have to sense the electric field of the wiring hidden in the wall. The nearest wire is often the one feeding the room lamp, so switching off the light looks like a power cut, and fields from other circuits, coupling drift and backup inverters cause false alarms or missed outages.',
        'Several spaced electrodes couple capacitively to the wiring with no electrical connection, and a phase-resolving front end forms a complex spatial response vector. During commissioning with the supply on, the device records the field with the lamp on and off and stores a persistent pattern and a switched-branch pattern. In every decision window it predicts the change an outage would cause from the current state, and reports an outage only when the observed change matches that prediction with a small residual.',
        'A test signal through the same electrodes corrects each channel for coupling drift, and a coded, carrier-hopping version checks the sensing path so a faulty channel is reported as a fault, not as “no power”. The device also recognises a switchover to inverter or UPS backup, and lights up from local storage when an outage happens in the dark.'],
     w:'Dr. Hemanta Kumar Sahu, Dharshan'},
    {no:'202641140614', dt:'27 Nov 2026', cat:'Sustainability', c:'#00a37a',
     t:'A System and Method for Temperature-Independent Sorting of Magnetised Permanent Magnets',
     s:'Sorts recovered magnets into ferrite, NdFeB and SmCo without ever knowing their temperature.',
     d:['Recovered permanent magnets must be separated by family before recycling: samarium contaminates recycled NdFeB and ferrite dilutes rare-earth content. Size, shape, coating, orientation and remaining magnetisation vary, so field strength alone can’t tell them apart, surface methods are fooled by plating, and temperature-based methods need an internal temperature that sensors can’t measure quickly or reliably.',
        'A conveyor carries each magnet through a three-axis coil station, a warm or cool air zone and a second identical station. Pickup coils measure the dipole moment and its direction, then excitation fields perpendicular to that moment, at frequencies chosen for that magnet, measure how its magnetisation rotates sideways, separated from rocking and eddy-current effects. The ratio of the change in rotational response to the change in moment classifies the magnet, and because both changes come from the same temperature step, the step cancels.',
        'Air jets divert each magnet to the right bin, and magnets with unreliable readings are set aside rather than guessed. The system also infers the temperature changes of magnets it has classified and uses them to regulate the air zone.'],
     w:'Dr. Kavitha Sambasivam, Deepak R, Eraiyanbu B, Vasunthra Thamarai V'},
    {no:'202641138698', dt:'27 Nov 2026', cat:'FinTech', c:'#0a84ff',
     t:'Gateway Apparatus and Method for Estimating Response Probability Between Automated Trading Agents Using Secret Delay Realizations',
     s:'Tells whether one AI trading agent is reacting to another, without ever seeing its code.',
     d:['Markets are increasingly run by automated agents, and regulators want to know which rivals an agent responds to and in which price direction. Timing alone can’t tell, because agents react to the same news at almost the same moment, and many agents are black boxes.',
        'A gateway between the market-data source and the agents adds a small, secret, randomized delay to each participant’s price updates, different for every recipient. Common-information updates share one delay, so they can’t create false links. A correlator relates each agent’s response times to the delays it actually received, giving a calibrated probability that agent A responds to participant B’s price rises or cuts. A sham delay that is drawn but never applied gives a built-in null reference.',
        'A secure element commits to the secret seed before measurement and reveals it afterwards so auditors can reproduce every result. In simulation, coordinated-pair detection reached an AUC of 0.96 to 0.99 under low and high news-driven confounding.'],
     w:'Danush P (original idea), Tanya Paul A, Pratham R, Shanmukh Bollam; Dr. Jayakumar K (mentor)'},
    {no:'202641137254', dt:'17 Nov 2026', cat:'Hardware Security', c:'#7a5cff',
     t:'Volatile Analog Disclosure Ledger Apparatus and Method for Pre-Emission Control of Cumulative Re-Identification',
     s:'A tamper-resistant analog memory that stops your uploads to AI services from adding up to your identity.',
     d:['Each upload looks harmless on its own, but district, birth year and employer spread across uploads can single a person out. Today’s data-loss tools check uploads one at a time, and software trackers can be wiped or rolled back.',
        'A small array of volatile analog cells records how much identifying information each class of destination has already received. Each row decays with a time constant matched to that destination’s retention period. Cells can only be raised by a one-way driver, and a read-only check with current-mode maximum circuits holds any upload that would cross a re-identification threshold.',
        'Paired cells with different thermal activation energies catch attempts to speed up forgetting by heating the chip. In simulation across 300 users and about 9,500 uploads, it allowed 37 re-identification events against 2,734 for per-upload filtering, with 2.2 times less energy per decision.'],
     w:'Dr. Hemanta Kumar Sahu, Kaniesh E, Eraiyanbu B'},
    {no:'202641136706', dt:'16 Nov 2026', cat:'Sustainability', c:'#00a37a',
     t:'Access-Switched Analyzer with Pressure-Balanced Reversible Medium Cartridge for Hot Process Liquids',
     s:'Measures, at process temperature and pressure, how well a medium stops fouling in hydrothermal carbonization water.',
     d:['Recycling hydrothermal carbonization process water saves carbon and heat, but dissolved intermediates polymerize into secondary char that coats reactor walls and heat exchangers. Cooling a sample to test it changes the very chemistry that causes fouling.',
        'One hot capture is split, without flashing, into a switched and a reference inventory, each with a deposition witness. A removal medium sits in a cartridge behind a pressure-balanced barrier that opens and closes with no dynamic seal. The medium’s effect comes from the change in the log ratio of the two deposition rates each time the barrier switches, so composition, temperature and sensor drift cancel out.'],
     w:'Dr. Kavitha Sambasivam, Eraiyanbu B, Vasunthra Thamarai'},
    {no:'202641136705', dt:'16 Nov 2026', cat:'Sustainability', c:'#00a37a',
     t:'System for Sorting Textile Articles by Resistance-Moisture Exponent Across an Applied Humidity Change',
     s:'Sorts textile waste by how its fibres respond to humidity, not by how they look.',
     d:['Fibre-to-fibre recycling needs feedstock sorted by composition, but near-infrared sorters read only the surface and are fooled by dyes, prints and coatings.',
        'Garments pass a reading station, a humid zone and a second station. At each, a microwave resonator measures moisture and roller electrodes measure resistance. The resistance-moisture exponent from the change between readings identifies the fibre family, and a diverter routes the garment. It also estimates blend share and flags damp or soiled items it can’t classify confidently.'],
     w:'Dr. Kavitha Sambasivam, Deepak R, Eraiyanbu B'},
    {no:'202641136593', dt:'15 Nov 2026', cat:'Manufacturing AI', c:'#d4a017',
     t:'System and Method for Automated Leather Hide Inspection and Cutting Layout Optimisation',
     s:'Edge AI that grades every part of a hide and cuts around defects in proportion to how sure it is.',
     d:['Scars, insect bites, grain damage and stains are scattered unevenly across every hide, and inspection and layout are still mostly done by eye in clusters like Ambur, Ranipet and Vaniyambadi.',
        'An embedded edge processor turns a calibrated hide image into a per-pixel defect map and a per-pixel uncertainty map. Each order’s grade profile sets severity thresholds and acceptable uncertainty. A nesting engine places patterns using a cost that combines geometric fit, defect severity and an uncertainty penalty that rises smoothly to full exclusion at the order’s tolerance, then exports the plan to a CNC cutter.'],
     w:'Prof. Sunanda Saha, Prof. Adrija Bhattacharya, R. Rohith Kumar'},
    {no:'202641124647', dt:'15 Oct 2026', cat:'RF & Sensing', c:'#2f6bff',
     t:'Passive Sensor Tag Having Dual Stochastic Breakdown Branches Sharing a Common Charge Storage Node',
     s:'A battery-free chipless tag whose reading does not depend on how far away the reader is.',
     d:['Passive tags run on harvested RF energy, so their readings drift whenever incident power changes with distance, orientation or surroundings.',
        'This tag has two matched branches drawing charge from one shared storage node. Each holds a stochastic breakdown element that fires at noise-randomised intervals and triggers a backscatter pulse. One branch carries the sensing element, the other a fixed reference. Because both see the same node and the same threshold noise, the ratio of their firing rates cancels incident power and tracks only the measurand.',
        'No clock, no assigned ID code, no battery.'],
     w:'Dr. Hemanta Kumar Sahu, Angad Reddy, Niranjana Sridhar, Richard Prince'},
    {no:'202641124648', dt:'15 Oct 2026', cat:'Hardware Security', c:'#7a5cff',
     t:'Method of Certifying an Electronic Component by Cross-Modal Interface Consistency Testing',
     s:'Catches counterfeit and tampered chips by checking whether all their interfaces agree on one physical state.',
     d:['Most chip verification checks each interface on its own, so an attacker only has to imitate each one separately.',
        'Every interface on a die is shaped by the same operating state: temperature, supply voltage, process variation. A probe stimulates the timing-domain and amplitude-domain interfaces, fits a shared operating-state vector with inverse-variance weighting, and computes a cross-modal consistency residual. If it exceeds the bound learned at enrolment, the part fails, even when every interface passes on its own.',
        'It needs no permanent modification to the device.'],
     w:'Dr. Hemanta Kumar Sahu, Angad Reddy, Niranjana Sridhar, Richard Prince'},
    {no:'202641125346', dt:'21 Oct 2026', cat:'Instrumentation', c:'#00a37a',
     t:'Apparatus and Method for Optically Qualified Incremental Impedance Measurement of a Compacted Particulate Specimen',
     s:'Pairs optical deformation imaging with impedance sensing to decide whether an electrical reading can be trusted.',
     d:['Measures the electrical response of compacted particulate materials under incremental loading.',
        'Optical deformation imaging is synchronised with complex impedance measurements over several spatially sensitive current patterns. The system spots local particle rearrangements and qualifies each electrical change as physically valid before accepting it.'],
     w:'Dr. Kavitha Sambasivam, Vishnu Priya, Eraiyanbu B'},
    {no:'202641125329', dt:'21 Oct 2026', cat:'Sustainability', c:'#00a37a',
     t:'Biochar Provenance Verification System Using Paired Conversion-Yield and Optical-Reflectance Severity Determinations',
     s:'Verifies a biochar batch’s declared feedstock and pyrolysis severity at the point of receipt.',
     d:['Combines two complementary measurements, conversion yield and optical reflectance, to estimate carbonisation severity.',
        'Disagreement between the two flags inconsistent declarations and possible blends, making biochar assessment at the receiving stage more transparent.'],
     w:'Dr. Kavitha Sambasivam, Eraiyanbu B, Vishnu Priya, Deepak R'},
    {no:'202641115862', dt:'28 Sep 2026', cat:'Product Design', c:'#ff5a36',
     t:'Deployable Parting-Vane Apparatus for Identification-Driven Presentation of a Selected Item from a Flexible Container',
     s:'A smart bag that parts its contents to present the exact book or file you asked for.',
     d:['Sensors identify each upright item and its position. Choose one by app, voice or schedule, and deployable supports open clearance around it while steadying its neighbours.',
        'During transport the mechanism doubles as a semi-rigid internal frame, and safety sensing stops motion on obstruction or abnormal load.',
        'Concept by Sachin T. Ponharish led the mechanical design and drafted the patent.'],
     w:'Sachin T (ideator)'},
    {no:'202641102292', dt:'25 Aug 2026', cat:'Healthcare AI', c:'#e2366b',
     t:'Privacy-Preserving Federated Learning System with Minority Synthesis for Robust Multi-Institutional Clinical Predictions',
     s:'Hospitals train one clinical model together without ever sharing raw patient data.',
     d:['Combines conditional generative models for synthetic minority-class data with differential privacy and secure aggregation.',
        'A minority-aware aggregation step weights each update by effective sample count, minority-class representation and update consistency. It also supports heterogeneous clinical modalities, low-rank adapters for efficient communication, and optional machine unlearning.'],
     w:'Under the guidance of Prof. Kathiravan Srinivasan'},
    {no:'202641076802', dt:'21 Jun 2026', cat:'Smart Buildings', c:'#2f6bff',
     t:'Vision-Augmented Multi-Elevator Dispatch System with Predictive AI Control',
     s:'Elevators that see the lobby, predict demand and prioritise accessibility and emergencies.',
     d:['Brings together computer vision, predictive intelligence, smartphone proximity detection, accessibility recognition, emergency detection and federated learning to optimise dispatch while protecting privacy.'],
     w:'Danush P (original concept)'},
    {no:'202641075276', dt:'18 Jun 2026', cat:'Food & AI', c:'#ff9f0a',
     t:'Multimodal Vision and Sensor Fusion Smart Cabinet for Automated Fruit Analysis and Personalised Dietary Recommendation',
     s:'A kitchen cabinet that recognises produce, judges ripeness and weight, and suggests what to eat.',
     d:['Deep learning, gas sensing and distributed force sensing identify fruits and vegetables, locate them, assess ripeness, estimate weight and compute nutrition, then turn the result into personalised dietary advice.'],
     w:'Dr. G. M. Karthik (mentor); Krishn Sumit Agarwal, Tharakesharasu Thennarasu, Karunakaram Nitya Ramita, Ark Khandelwal'},
    {no:'202641074228', dt:'15 Jun 2026', cat:'Human Sensing', c:'#e2366b',
     t:'Multimodal Stress Detection System Using Instrumented Computer Input Devices',
     s:'KeyStress reads stress from the keyboard and mouse you already use, with no wearables and no cloud.',
     d:['Fuses keystroke dynamics, force sensing, electrodermal activity and IMU data from an instrumented keyboard and pointing device.',
        'It detects stress in real time, identifies its predominant source, computes a composite score and delivers adaptive interventions, all processed on-device.'],
     w:''},
    {no:'202641068131', dt:'30 May 2026', cat:'Water', c:'#00b3d6',
     t:'Adaptive Water Quality Gating Apparatus with Predictive Membrane Protection',
     s:'A smart gate that stops bad water before it reaches a home RO membrane.',
     d:['Continuously monitors TDS, pH and temperature. Adaptive thresholds and temporal pattern analysis decide whether incoming water is fit to filter and close the flow if not, cutting premature membrane wear, maintenance and downtime.'],
     w:'Dr. Jayakumar K, Richard Prince'},
    {no:'202641058588', dt:'8 May 2026', cat:'Healthcare AI', c:'#e2366b',
     t:'Distributed Public-Health Surveillance System for Privacy-Preserving Detection of Emerging Clinical Event Patterns',
     s:'Federated early-warning for outbreaks across many hospitals, without moving patient records.',
     d:['Facilities keep data local and contribute encrypted model updates. The system flags abnormal clinical patterns, supports spatio-temporal outbreak detection and generates decision-support outputs for clinicians.'],
     w:''},
    {no:'202641064003', dt:'21 May 2026', cat:'Energy', c:'#ff9f0a',
     t:'Machine-Learning-Powered IoT-Based Sustainable Home Energy Management System',
     s:'Predicts household demand and schedules appliances around solar, tariffs and comfort.',
     d:['Monitors usage, occupancy, environment, renewable availability and grid parameters. A hybrid edge-cloud architecture forecasts demand, schedules appliances, detects abnormal consumption and minimises cost.'],
     w:''},
    {no:'202641053872', dt:'28 Apr 2026', cat:'Water', c:'#00b3d6',
     t:'Automated Hard Water to Soft Water Conversion and Vending System',
     s:'Unattended softening and dispensing with load-cell accuracy and transaction validation.',
     d:['Load-cell measurement, controlled chemical dosing and regulated flow run under microcontroller closed-loop control, with overflow protection and abnormal-condition detection for safe unattended use.'],
     w:'Dr. Malaya Kumar Hota, Dr. Jayakumar K'},
    {no:'202641059404', dt:'10 May 2026', cat:'RF & Sensing', c:'#2f6bff',
     t:'Portable Wind Field Measurement System with Bird Drift Prediction',
     s:'A triangular sensor array that maps local 2-D wind vectors and predicts how birds will drift.',
     d:['Multiple wind sensing elements in a triangular arrangement give wind magnitude, direction and spatial variation, with applications in aviation safety, wildlife monitoring and environmental studies.'],
     w:'Dr. T. Poornima, Richard Prince'},
    {no:'202641031032', dt:'15 Mar 2026', cat:'Smart Buildings', c:'#2f6bff',
     t:'Smart Classroom Attendance System with RFID Detection, Camera Verification, Blockchain Logging and Occupancy-Based Energy Control',
     s:'Attendance that can’t be proxied, and a classroom that switches itself off when empty.',
     d:['RFID detection marks each student, and camera verification confirms the person carrying the tag is really there.',
        'Every record is written to a tamper-evident blockchain log, while room occupancy drives lighting and power so empty classrooms stop wasting energy.'],
     w:''}
  ];
  window.__P = P;

  function card(p,i){
    return '<button class="pc" data-i="'+i+'" data-cat="'+p.cat+'" style="--c:'+p.c+'" data-r data-d="'+(i%3)+'">'+
      '<span class="tag">'+p.cat+'</span><h3>'+p.t+'</h3><p>'+p.s+'</p>'+
      '<span class="no"><span>IN '+p.no+' · '+p.dt+'</span><span class="plus">+</span></span>'+'</button>';
  }

  document.addEventListener('DOMContentLoaded', function(){
    var root = document.documentElement;

    /* render patents where asked */
    var rail = document.getElementById('rail');
    if (rail) rail.innerHTML = P.slice(0,8).map(card).join('');
    var grid = document.getElementById('pgrid');
    if (grid) grid.innerHTML = P.map(card).join('');

    /* field breakdown bars */
    var bars = document.getElementById('bars');
    if (bars){
      var cnt = {}, col = {};
      P.forEach(function(p){ cnt[p.cat]=(cnt[p.cat]||0)+1; col[p.cat]=p.c; });
      var ks = Object.keys(cnt).sort(function(a,b){return cnt[b]-cnt[a]});
      var mx = cnt[ks[0]];
      bars.innerHTML = ks.map(function(k,i){ return '<div class="bar" style="--c:'+col[k]+';--w:'+(cnt[k]/mx*100)+'%;--d:'+i+'"><span>'+k+'</span><span class="track"><span class="fill"></span></span><b>'+cnt[k]+'</b></div>'; }).join('');
    }

    /* filter chips */
    var chips = document.getElementById('chips');
    if (chips && grid){
      var cats = ['All'].concat(P.map(function(p){return p.cat}).filter(function(v,i,a){return a.indexOf(v)===i}));
      chips.innerHTML = cats.map(function(c,i){return '<button class="chip'+(i?'':' on')+'">'+c+'</button>'}).join('');
      chips.addEventListener('click', function(e){
        var b = e.target.closest('.chip'); if(!b) return;
        chips.querySelectorAll('.chip').forEach(function(x){x.classList.toggle('on', x===b)});
        var c = b.textContent;
        grid.querySelectorAll('.pc').forEach(function(el){
          var show = c==='All' || el.dataset.cat===c;
          el.classList.toggle('out', !show);
          if (show){ el.classList.remove('in'); requestAnimationFrame(function(){ el.classList.add('in') }); }
        });
      });
    }

    /* sheet */
    var sheet = document.getElementById('sheet');
    document.addEventListener('click', function(e){
      var g=e.target.closest('.gp,.gp2'); if (g){ try{ navigator.clipboard.writeText(g.dataset.no) }catch(_){} if (g.classList.contains('gp')) return; }
      var pc = e.target.closest('.pc');
      if (pc && sheet){
        var p = P[+pc.dataset.i];
        sheet.querySelector('.body').innerHTML =
          '<span class="eyebrow" style="color:'+p.c+'">'+p.cat+'</span><h2>'+p.t+'</h2>'+
          p.d.map(function(x){return '<p>'+x+'</p>'}).join('')+
          '<dl class="meta"><div><dt>Application No.</dt><dd>'+p.no+'</dd></div><div><dt>Status</dt><dd>Published '+(p.dt||'2026')+', Indian Patent Office</dd></div>'+
          (p.w?'<div style="grid-column:1/-1"><dt>With</dt><dd>'+p.w+'</dd></div>':'')+'</dl>';
        sheet.classList.add('open'); root.style.overflow='hidden'; if(window.__lenis) __lenis.stop();
      } else if (pc && !sheet){ location.href = 'patents.html'; }
      if (e.target.closest('[data-close]')){ sheet.classList.remove('open'); root.style.overflow=''; if(window.__lenis) __lenis.start(); }
    });
    document.addEventListener('keydown', function(e){ if(e.key==='Escape' && sheet && sheet.classList.contains('open')){ sheet.querySelector('[data-close]').click(); } });

    /* rail buttons */
    document.querySelectorAll('[data-rail]').forEach(function(b){
      b.addEventListener('click', function(){ var r=document.getElementById('rail'); r.scrollBy({left:(+b.dataset.rail)*380, behavior:'smooth'}); });
    });

    /* nav: active tab, hide on scroll, burger */
    var nav = document.querySelector('.nav');
    var here = (location.pathname.split('/').pop() || 'index.html');
    nav.querySelectorAll('.tabs a').forEach(function(a){ if (a.getAttribute('href')===here) a.classList.add('on'); });
    nav.querySelector('.burger').addEventListener('click', function(){ nav.classList.toggle('open'); });
    var lastY = 0;

    /* smooth scroll */
    if (!reduce && window.Lenis){
      try{
        var lenis = new Lenis({lerp:.09, smoothWheel:true});
        window.__lenis = lenis;
        (function raf(t){ lenis.raf(t); requestAnimationFrame(raf); })(0);
      }catch(e){}
    }

    /* reveals */
    var io = new IntersectionObserver(function(es){
      es.forEach(function(en){ if(en.isIntersecting){ en.target.style.setProperty('--d', en.target.dataset.d||0); en.target.classList.add('in'); io.unobserve(en.target); } });
    }, {threshold:.12, rootMargin:'0px 0px -6% 0px'});
    document.querySelectorAll('.bars').forEach(function(b){ io.observe(b) });
    function watch(){ document.querySelectorAll('[data-r]:not(.in)').forEach(function(el){ io.observe(el) }); }
    watch();

    /* counters */
    var cio = new IntersectionObserver(function(es){
      es.forEach(function(en){
        if(!en.isIntersecting) return; cio.unobserve(en.target);
        var el=en.target, to=+el.dataset.count, t0=null, dur=1400;
        if (reduce){ el.firstChild.nodeValue = to; return; }
        (function step(t){ if(!t0) t0=t; var k=Math.min(1,(t-t0)/dur), e=1-Math.pow(1-k,4); el.firstChild.nodeValue = Math.round(to*e); if(k<1) requestAnimationFrame(step); })(performance.now());
      });
    },{threshold:.6});
    document.querySelectorAll('[data-count]').forEach(function(el){ cio.observe(el) });

    /* scroll-linked effects */
    var pin = document.querySelector('.pin'), media = pin && pin.querySelector('.pin-media'), cap = pin && pin.querySelector('.pin-cap');
    var pars = [].slice.call(document.querySelectorAll('.split-media img'));
    var words = document.querySelector('.words'), wl = words ? [].slice.call(words.querySelectorAll('.w')) : [];
    function onScroll(){
      var y = window.scrollY, vh = innerHeight;
      if (y > lastY + 6 && y > 300 && !nav.classList.contains('open')) nav.classList.add('hide');
      else if (y < lastY - 6) nav.classList.remove('hide');
      lastY = y;
      if (media && !reduce){
        var r = pin.getBoundingClientRect(), k = Math.min(1, Math.max(0, -r.top / (r.height - vh)));
        var e = 1 - Math.pow(1-Math.min(1,k*1.6),3);
        var sx = (innerWidth / media.offsetWidth), sy = (vh / media.offsetHeight);
        var s = 1 + (Math.max(sx,sy) - 1) * e;
        media.style.transform = 'scale('+s.toFixed(4)+')';
        media.style.borderRadius = (40*(1-e)).toFixed(1)+'px';
        cap.classList.toggle('show', k > .55);
      }
      if (!reduce) pars.forEach(function(img){
        var b = img.parentNode.getBoundingClientRect(); if (b.bottom < 0 || b.top > vh) return;
        var p = (b.top + b.height/2 - vh/2) / vh; img.style.transform = 'scale(1.12) translateY('+(p*-6).toFixed(2)+'%)';
      });
      if (wl.length){
        var wr = words.getBoundingClientRect(), wk = Math.min(.999, Math.max(0, -wr.top / (wr.height - vh)));
        var idx = Math.floor(wk * wl.length);
        wl.forEach(function(w,i){ w.classList.toggle('on', i<=idx && wr.top < vh*.2) });
      }
    }
    window.addEventListener('scroll', onScroll, {passive:true});
    onScroll();

    /* tilt + spotlight on cards */
    if (!reduce && matchMedia('(hover:hover)').matches){
      document.addEventListener('pointermove', function(e){
        var c = e.target.closest('.pc,.card,.step,.tile,.stat,.cbox,.orb'); if(!c) return;
        var r = c.getBoundingClientRect(), x=(e.clientX-r.left)/r.width, y=(e.clientY-r.top)/r.height;
        c.style.setProperty('--mx', (x*100)+'%'); c.style.setProperty('--my', (y*100)+'%');
        if (!c.classList.contains('tile') && !c.classList.contains('orb')) c.style.transform='perspective(900px) rotateX('+((.5-y)*6)+'deg) rotateY('+((x-.5)*8)+'deg) translateY(-4px)';
      });
      document.addEventListener('pointerout', function(e){ var c=e.target.closest('.pc,.card,.step,.stat,.cbox'); if(c && !c.contains(e.relatedTarget)) c.style.transform=''; });
      /* magnetic buttons */
      document.querySelectorAll('.btn').forEach(function(b){
        b.addEventListener('pointermove', function(e){ var r=b.getBoundingClientRect(); b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.25)+'px,'+((e.clientY-r.top-r.height/2)*.35)+'px)'; });
        b.addEventListener('pointerleave', function(){ b.style.transform=''; });
      });
    }
    /* rotating hero word */
    var rot = document.getElementById('rot');
    if (rot && !reduce){
      var words = rot.dataset.words.split('|'), wi = 0;
      setInterval(function(){
        rot.classList.add('out');
        setTimeout(function(){ wi=(wi+1)%words.length; rot.textContent=words[wi]; rot.classList.remove('out'); }, 420);
      }, 2400);
    }
    /* live signal waveform */
    var cv = document.getElementById('wave');
    if (cv && !reduce){
      var cx = cv.getContext('2d'), t=0, mx=.5;
      window.addEventListener('pointermove', function(e){ mx = e.clientX/innerWidth; });
      (function draw(){
        var w=cv.width=cv.offsetWidth*devicePixelRatio, h=cv.height=cv.offsetHeight*devicePixelRatio;
        cx.clearRect(0,0,w,h);
        [['rgba(255,90,54,.55)',1],['rgba(255,179,64,.35)',.6],['rgba(138,180,255,.25)',.35]].forEach(function(L,k){
          cx.beginPath(); cx.strokeStyle=L[0]; cx.lineWidth=1.4*devicePixelRatio;
          for(var x=0;x<=w;x+=6){ var u=x/w, env=Math.exp(-Math.pow((u-mx)*3,2));
            var y=h/2+Math.sin(u*28+t*(1+k*.4)+k)*h*.32*L[1]*env*Math.cos(u*6-t*.6); x?cx.lineTo(x,y):cx.moveTo(x,y); }
          cx.stroke();
        });
        t+=.03; requestAnimationFrame(draw);
      })();
    }
    requestAnimationFrame(function(){ setTimeout(function(){ root.classList.add('loaded') }, 60) });
    document.getElementById('yr') && (document.getElementById('yr').textContent = new Date().getFullYear());
  });
})();
