/* Ponharish Kumar J: shared behaviour for every page */
(function(){
  'use strict';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var wide = window.matchMedia ? matchMedia('(min-width:901px)') : {matches:true};
  var mid = window.matchMedia ? matchMedia('(min-width:601px)') : {matches:true};

  /* ---------- one colour per field, all readable on white ---------- */
  var COLOURS = {
    'RF & Sensing':'#1e40af', 'Hardware Security':'#6a3fd1', 'Healthcare AI':'#c2185b', 'Water':'#0277a8',
    'Instrumentation':'#37474f', 'Smart Buildings':'#0b7285', 'Energy':'#8a6100', 'Sustainability':'#2e7d32',
    'Food & AI':'#b8420a', 'Human Sensing':'#8e24aa', 'Product Design':'#c2361b', 'Manufacturing AI':'#795548',
    'FinTech':'#6b6a00'
  };

  /* ---------- patent data. filed = filing date, pub = publication date ---------- */
  var P = [
    {no:'202641153100', pub:'Dec 2026', cat:'Instrumentation',
     t:'Two-Phase Co-Extraction Apparatus for Verifying Ethanol-Blended Petrol',
     s:'Checks whether E20 petrol is really E20, and whether kerosene has been mixed in.',
     d:['The usual field check mixes petrol with water in a cylinder and reads how much the water layer grows. It is rough, because some petrol dissolves into the water too, and how much depends on a base fuel nobody at the pump knows. Ethanol also hides the signs of kerosene, so density alone can’t reliably catch it.',
        'This apparatus keeps both layers. A small temperature-controlled cell mixes metered fuel and water, and an infrared sensor confirms they have fully separated. One vibrating cell measures the density of the water layer. A second measures the density of the leftover petrol and how easily it flows. Together they reveal what the base fuel is, so the ethanol reading can be corrected without a reference sample.',
        'With the ethanol gone, the leftover petrol also shows whether kerosene was added. Water is the only reagent, and no chromatograph or spectrometer is needed. In simulation, the ethanol error was about 0.07% by volume, against 2.61% for the usual cylinder reading. A portable version could finish a test in about ten minutes.'],
     w:''},
    {no:'202641153019', pub:'Dec 2026', filed:'18 Dec 2026', cat:'RF & Sensing',
     t:'Re-Entry Blackout Telemetry System Using Counter-Biased Keying Zones',
     s:'Lets a returning spacecraft send data through the radio blackout, using the glow of its own plasma.',
     d:['When a capsule returns from space, the air around it turns into hot plasma that blocks radio. Telemetry, voice and tracking are lost for minutes, during the most dangerous part of the flight. Most earlier ideas keep the onboard transmitter and try to push its signal through that layer.',
        'This one uses the plasma itself. The hot layer already gives off faint microwaves. Two magnet zones side by side in the capsule’s back shell, with opposite fields, control which way those microwaves twist, right or left. Small extra windings flip the twist with each bit of data, so the vehicle needs no radio transmitter for the data. A ground antenna compares the two twists and reads each bit from which one is brighter.',
        'Comparing two twists, and checking against a reference channel, helps the link cope with changes in temperature and aim. In simulation, it carried 100 bits per second at 60 km and 10 bits per second at up to 150 km, with no errors in the 18,000 symbols tested. The link works best between about 55 and 80 km altitude.'],
     w:'Dr. Jayakumar K, Dhanish Ram, Emil Kuriakose Kiran'},
    {no:'202641153022', pub:'Dec 2026', cat:'Energy',
     t:'Photovoltaic Array Apparatus with Self-Verifying Deployable Cover Distinguishing Cover Holes from Skirt Openings',
     s:'Solar panels that check their own hail cover for holes and gaps.',
     d:['Hail can crack thousands of solar modules in one storm. Covers help only if they are really in place and undamaged, but they jam, lift in the wind, get soaked or are holed by the hail they are meant to stop. A limit switch reports the roller, not the fabric over each module.',
        'Here the solar modules do the inspecting. With the cover closed, any light that gets in shows where it has failed. Small sections of each module are read one at a time as light sensors. Sunlight through a hole moves along the row as the sun moves, while a gap at the side grows as the sun turns towards it. A hole is declared only when the pattern fits.',
        'At night, some modules glow in the infrared while their neighbours watch, which confirms the cover is present, fully closed and dry. In simulation, every cover hole tested was found and located to within 0.03 m, with no false holes declared.'],
     w:'Dr. Avinash Chandra (guide), Dhanish Ram, Vasunthra Thamarai'},
    {no:'202641153008', pub:'Dec 2026', cat:'RF & Sensing',
     t:'Radar System with Specular Panels and Coded Passive Garment for Measuring Limb Joint Rotation',
     s:'Radar that checks a cricket bowler’s elbow against the 15-degree limit, without a lab.',
     d:['In cricket, a delivery is illegal if the bowler’s elbow straightens by more than 15 degrees before release. Today that is tested in a few specialist labs, with markers and infrared cameras, away from real match conditions. Video can mislead because the upper arm twists, and a single radar sees movement along only one line.',
        'Flat panels act as mirrors, so one 77 to 81 GHz radar sees the arm from several directions. The bowler wears a sleeve with small coded reflectors and no electronics or battery. The codes tell the reflectors apart even when they overlap, and a model that knows the elbow is a hinge works out how fast it straightens.',
        'Each delivery is reported as legal, illegal or indeterminate, with its uncertainty. In simulation, all 60 deliveries got a result and none fell on the wrong side of the limit. Errors were 1.6 to 2.3 degrees for fast and wrist-dominant actions, and 3.7 to 4.6 degrees for spin.'],
     w:'Dr. Avinash Chandra (guide), Dhanish Ram, Darshansai Mohan, Eniyann A'},
    {no:'202641152143', pub:'25 Dec 2026', filed:'17 Dec 2026', cat:'Sustainability',
     t:'Bias-Reversed Magnetocaloric Thermography System and Method for Determining Chromium Content and Sorting Leather Waste',
     s:'Tells chrome-tanned leather from chrome-free leather on a moving belt, without touching it.',
     d:['Most leather is tanned with chromium. Chrome-free scrap can become gelatin, compost or biogas, but once it mixes with chrome-tanned scrap that value is lost. Surface tests can be fooled by a finish or a dye that contains chromium of its own.',
        'Chromium in leather warms and cools very slightly when a magnetic field around it changes. An infrared camera reads that change as each piece passes through two magnets of opposite direction. Subtracting the two readings cancels most of the stray heat. A moisture reading then turns the result into chromium content, whatever the thickness or density of the piece.',
        'This is a simulation result, with no prototype yet. The full method sorted 96.3% of 3,000 mixed pieces correctly, against 71.6% for a single ordinary reading, and sent no chrome-free piece to the chrome stream. The signal is tiny, so it needs very strong magnets, and checking the strict chrome-free limit works best on pre-frozen pieces.'],
     w:'Dr. Kavitha Sambasivam, Deepak R, Eraiyanbu B, Vasunthra Thamarai'},
    {no:'202641152136', pub:'25 Dec 2026', filed:'17 Dec 2026', cat:'Sustainability',
     t:'System and Method for Sorting Non-Ferrous Metal Fragments by Inductively Pumped Thermal Relaxation',
     s:'Sorts scrap metal by how quickly a tiny pulse of heat fades, whatever the shape of the piece.',
     d:['Shredded cars and appliances leave a mix of aluminium alloys, copper and brass. It is worth far more once separated, but the usual electrical sensors are confused by the size, thickness and distance of each piece.',
        'Here one coil does two jobs. It gives the fragment a very short burst of heat, then listens as that heat spreads inward. How fast the signal fades depends on the metal, not on how strong the signal is. A second reading at another frequency checks the first, and any piece that fails the check is set aside instead of guessed.',
        'This is a simulation result. It told wrought from cast aluminium about 98% of the time, against 83% to 93% for a conventional method. Cast aluminium and brass look alike to it, so they are separated by density first, and pieces smaller than the coil are mostly set aside.'],
     w:'Dr. Kavitha Sambasivam, Deepak R, Eraiyanbu B, Vasunthra Thamarai'},
    {no:'202641152969', pub:'25 Dec 2026', filed:'18 Dec 2026', cat:'Instrumentation',
     t:'System for Distinguishing Wet and Thinned Pipe Insulation Using an Energized Heating Element',
     s:'Uses the heating cable already on a pipe to find where water is hiding under the insulation.',
     d:['Water trapped under pipe insulation rusts the steel where nobody can see it, and it is a leading cause of unplanned leaks in refineries and chemical plants. Wet insulation and thin insulation both lose heat, so temperature alone cannot tell them apart.',
        'Many of these pipes already carry an electric heating cable. This system varies the cable’s power in a known pattern and reads the cable itself as a row of thermometers. Comparing how each section responds to the cable and to the outside air gives two numbers: how well the insulation blocks heat, and how much heat it stores. Water stores more heat, so a wet section stands out from a thin one.',
        'This is a simulation result. About 98.9% of sections were classified correctly and every wet section was found, whether the pipe was full or empty. The estimate of how much water is present is only a rough guide.'],
     w:'Prof. Bijaylaxmi Das, Yugendran, Agastyaraju Gowri Sri Charan'},
    {no:'202641153023', pub:'25 Dec 2026', filed:'18 Dec 2026', cat:'Hardware Security',
     t:'Network Attachment Apparatus with Clock-Expiring Destructive-Read Pad Memory for Safety Communication',
     s:'Carries safety alarms over Wi-Fi you cannot trust, using secret keys that destroy themselves on a clock.',
     d:['Patient monitors, gas detectors and lone-worker alarms often share public or semi-public Wi-Fi. An attacker who runs that network can forge messages, or flood the device until its protection runs out.',
        'This device carries a store of one-time secret keys. A hardware clock uses up one key in every time slot, whether or not a message is sent, and reading a key erases it. Flooding cannot drain the store, and a stolen device gives away no past keys. Only a fixed number of checks is allowed per slot, which puts a firm limit on forgery. If the safety messages stop, the device switches to a safe state.',
        'In simulation the key store lasted 7.78 days at every flooding rate, against under two hours for a design that spends a key on every message received. Fresh keys are loaded through a physical dock, so they never cross a network.'],
     w:'Prof. Bijaylaxmi Das, Danush P, Vasunthra Thamarai'},
    {no:'202641153040', pub:'25 Dec 2026', filed:'18 Dec 2026', cat:'Instrumentation',
     t:'Apparatus and Method for Locating a Concealed Short in a Populated Circuit Assembly by Route-Invariant Thermoelastic Emission',
     s:'Finds a hidden short circuit on a finished board by listening for it.',
     d:['When a circuit board has a short, a meter tells you that it exists but not where. The fault may sit under a chip or inside the board, where a thermal camera cannot see it.',
        'This apparatus sends a coded current through the board. The short heats and cools with the code and gives off faint sound waves, which sensors pressed on the board pick up. The current is then sent along different routes. Heating in the tracks changes with the route, but the short stays in the same place, so the point that shows up on every route is the fault.',
        'This is a simulation result. It placed 97% of shorts within 3 mm, against 6% without its key correction step. On real boards the expected accuracy is about 2 to 3 mm, or about 5 mm for shorts deep in the middle of the board.'],
     w:'Prof. Bijaylaxmi Das, Danush P, Vasunthra Thamarai'},
    {no:'202641152129', pub:'25 Dec 2026', filed:'17 Dec 2026', cat:'Instrumentation',
     t:'System and Method for Detecting Single-Ended Sharp Conductors in Closed Containers',
     s:'Finds a used needle hidden inside a closed waste bag, without opening it.',
     d:['Used needles end up in ordinary waste bags, and the people who handle those bags get pricked. Metal detectors react more to staples, bottle caps and foil than to a thin needle, and many needles are barely magnetic. X-ray machines bring radiation, shielding and licences.',
        'This system looks for sharpness, not metal. It surrounds the closed bag with an electric field and turns the field’s direction step by step. A sharp tip concentrates the field and gives off tiny electrical pulses. The system then reverses the field. A needle has one sharp end, so its pulses change, while a cut wire has two and looks much the same both ways. The bag is then sent to sharps, manual checking or normal handling.',
        'This is a simulation result, with no prototype yet. 99.8% of needles were sent to the sharps bin, and no staples, foil or coins were. About 17% of cut wires were also treated as sharps. The main limit is a needle whose tip is buried with no air around it, which is missed, so the bag may be tumbled between passes.'],
     w:'Dr. Kavitha Sambasivam, Deepak R, Eraiyanbu B, Vasunthra Thamarai'},
    {no:'202641150043', pub:'Dec 2026', cat:'Smart Buildings',
     t:'Elevator Group Control System and Method Scheduling Passenger-Intent Sensing from Car-Specific Stop-Commitment Deadlines',
     s:'Lifts that look for passengers only while a car can still stop for them.',
     d:['A normal lift reacts only when someone presses the button. Cameras and depth sensors can spot people walking up, but working out who will actually board is costly, and the answer often comes when no car can use it. A moving car can accept a new stop only until a certain moment, and every extra stop delays the people already waiting or riding.',
        'Here, the motion of each car decides when to look and when to act. For every car, the controller works out the last moment a stop is still possible, even while the car is speeding up. It asks for one more look at a person only if the answer can arrive in time and is worth its cost. Before adding a stop, it compares every registered passenger’s trip with and without it, and refuses if anyone would be delayed too much.',
        'It sits above existing certified car controllers and never touches the drive, doors or safety chain. If a sensor or link fails, the lifts go back to normal service. In simulation, waiting times matched fixed-rate sensing with 91 to 97% fewer intent checks, and no accepted stop turned out to be impossible.'],
     w:'Dr. Kavitha Sambasivam, Deepak R, Eraiyanbu B, Vasunthra Thamarai'},
    {no:'202641141852', pub:'Dec 2026', cat:'Sustainability',
     t:'System and Method for Identifying Polymers of Carbon-Pigmented Plastic Articles by Pigment EPR',
     s:'Sorts black e-waste plastics by polymer by reading the carbon black itself.',
     d:['Black plastics are a large share of e-waste, and after density separation HIPS, ABS, PC/ABS and PC still sink together. Near-infrared sorting fails because carbon black absorbs almost all NIR light, and mid-infrared, terahertz and Raman methods read only the outermost micrometres, which paint, dust and ageing distort.',
        'The carbon black becomes the sensor. Its EPR signal broadens with the local oxygen level, so when the gas at an article’s surface is switched, for example from air to nitrogen, the oxygen front moving inward reveals the polymer, not the pigment. Measuring heads along a conveyor tunnel take EPR spectra over time, each floating on its own nitrogen film, with resonators whose sensitivity decays with depth at a rate set by the conductor period, so depth information comes without a field gradient.',
        'A diffusion model fitted to the spectra gives each article’s oxygen transport coefficient, with gain, offset and pigment response fitted as free parameters so pigment grade and thickness don’t matter. Optional gated NIR heating adds the activation energy of diffusion as a second fingerprint, and unreliable articles are set aside for manual sorting rather than misassigned.'],
     w:'Dr. Kavitha Sambasivam, Deepak R, Eraiyanbu B, Vasunthra Thamarai'},
    {no:'202641141850', pub:'4 Dec 2026', filed:'26 Nov 2026', cat:'Instrumentation',
     t:'Pressure-Clamped Apparatus for Characterizing Interfacial Detachment of Fine Powders Using Modulated Body Force',
     s:'Turns the centuries-old “does it float?” test for fine powders into a mass-calibrated measurement.',
     d:['Bhasma-class calcined mineral powders are judged by sprinkling them on still water and accepting them if they float, a test that is subjective and gives no number. A Langmuir-type trough can compress a powder layer and track how its area shrinks, but it can’t tell particles that leave the surface from a layer that only folds or stacks.',
        'This apparatus holds the layer at a fixed surface pressure in a closed loop and measures how fast its area shrinks. Below the depth reached by surface folds, a magnetic or acoustic body force is switched on and off. Detached particles follow the modulated force while attached folds and the liquid largely don’t, and the detector reads only the signal synchronous with the modulation, rejecting convection, stray light and drift. A collector on a mass sensor keeps the signal in real mass units.',
        'At each held pressure, one ratio, detached-mass flux divided by areal mass density times area-loss rate, classifies the layer’s behaviour. Because both rates are measured at the same pressure, calibration errors cancel. It applies to any fine powder whose surface behaviour matters, such as pigments, flotation feeds and pharmaceutical powders.'],
     w:'Veerapu Goutham, Gopinath Palanisamy, Dhanish Ram, Aastha Singla'},
    {no:'202641140788', pub:'27 Nov 2026', filed:'25 Nov 2026', cat:'Instrumentation',
     t:'Fault Identification System for a Commutated Multi-Path Network Using Affine Path Reassignment',
     s:'Finds the faulty switch inside an RF or power circuit using only its input and output pins.',
     d:['Many RF and power circuits, such as N-path filters and mixers, magnet-free circulators, time-interleaved samplers and multiphase converters, are built from identical paths that take turns in a fast cycle. When one degrades, its mismatch shows up only as spurious tones that blend every path, and because each path always sits in the same time slot, a bad switch and a bad clock edge look identical.',
        'A small index mapper added to the clock-phase generator reassigns path n to slot (a·n + b) mod N, with a coprime to N, so every path is still used once per cycle and the circuit keeps working normally. A fault in a path moves with the path when the assignment changes, while a fault in a time slot stays put. Changing the multiplier and offset gives enough equations to estimate a deviation for every path and slot, and the circuit’s own mismatch acts as the reference, so cables and detectors need no calibration.',
        'In simulation, faults as small as a 20% rise in switch on-resistance, a 3% loss of capacitance or a 3 ps clock-edge error were located correctly in 95 to 99% of cases, against at most 50% with the normal fixed order.'],
     w:'Dr. Hemanta Kumar Sahu, Yugendran, Sricharan'},
    {no:'202641140786', pub:'27 Nov 2026', filed:'25 Nov 2026', cat:'Smart Buildings',
     t:'Non-Galvanic Supply Outage Detection Apparatus Using Spatial Field Transition Matching',
     s:'A wall-mounted emergency light that can tell a real power cut from someone switching off the lamp.',
     d:['Emergency lights that aren’t wired in have to sense the electric field of the wiring hidden in the wall. The nearest wire is often the one feeding the room lamp, so switching off the light looks like a power cut, and fields from other circuits, coupling drift and backup inverters cause false alarms or missed outages.',
        'Several spaced electrodes couple capacitively to the wiring with no electrical connection, and a phase-resolving front end forms a complex spatial response vector. During commissioning with the supply on, the device records the field with the lamp on and off and stores a persistent pattern and a switched-branch pattern. In every decision window it predicts the change an outage would cause from the current state, and reports an outage only when the observed change matches that prediction with a small residual.',
        'A test signal through the same electrodes corrects each channel for coupling drift, and a coded, carrier-hopping version checks the sensing path so a faulty channel is reported as a fault, not as “no power”. The device also recognises a switchover to inverter or UPS backup, and lights up from local storage when an outage happens in the dark.'],
     w:'Dr. Hemanta Kumar Sahu, Dharshan'},
    {no:'202641140614', pub:'27 Nov 2026', cat:'Sustainability',
     t:'A System and Method for Temperature-Independent Sorting of Magnetised Permanent Magnets',
     s:'Sorts recovered magnets into ferrite, NdFeB and SmCo without ever knowing their temperature.',
     d:['Recovered permanent magnets must be separated by family before recycling: samarium contaminates recycled NdFeB and ferrite dilutes rare-earth content. Size, shape, coating, orientation and remaining magnetisation vary, so field strength alone can’t tell them apart, surface methods are fooled by plating, and temperature-based methods need an internal temperature that sensors can’t measure quickly or reliably.',
        'A conveyor carries each magnet through a three-axis coil station, a warm or cool air zone and a second identical station. Pickup coils measure the dipole moment and its direction, then excitation fields perpendicular to that moment, at frequencies chosen for that magnet, measure how its magnetisation rotates sideways, separated from rocking and eddy-current effects. The ratio of the change in rotational response to the change in moment classifies the magnet, and because both changes come from the same temperature step, the step cancels.',
        'Air jets divert each magnet to the right bin, and magnets with unreliable readings are set aside rather than guessed. The system also infers the temperature changes of magnets it has classified and uses them to regulate the air zone.'],
     w:'Dr. Kavitha Sambasivam, Deepak R, Eraiyanbu B, Vasunthra Thamarai V'},
    {no:'202641138698', pub:'27 Nov 2026', cat:'FinTech',
     t:'Gateway Apparatus and Method for Estimating Response Probability Between Automated Trading Agents Using Secret Delay Realizations',
     s:'Tells whether one AI trading agent is reacting to another, without ever seeing its code.',
     d:['Markets are increasingly run by automated agents, and regulators want to know which rivals an agent responds to and in which price direction. Timing alone can’t tell, because agents react to the same news at almost the same moment, and many agents are black boxes.',
        'A gateway between the market-data source and the agents adds a small, secret, randomized delay to each participant’s price updates, different for every recipient. Common-information updates share one delay, so they can’t create false links. A correlator relates each agent’s response times to the delays it actually received, giving a calibrated probability that agent A responds to participant B’s price rises or cuts. A sham delay that is drawn but never applied gives a built-in null reference.',
        'A secure element commits to the secret seed before measurement and reveals it afterwards so auditors can reproduce every result. In simulation, coordinated-pair detection reached an AUC of 0.96 to 0.99 under low and high news-driven confounding.'],
     w:'Danush P (original idea), Tanya Paul A, Pratham R, Shanmukh Bollam; Dr. Jayakumar K (mentor)'},
    {no:'202641137254', filed:'17 Nov 2026', cat:'Hardware Security',
     t:'Volatile Analog Disclosure Ledger Apparatus and Method for Pre-Emission Control of Cumulative Re-Identification',
     s:'A tamper-resistant analog memory that stops your uploads to AI services from adding up to your identity.',
     d:['Each upload looks harmless on its own, but district, birth year and employer spread across uploads can single a person out. Today’s data-loss tools check uploads one at a time, and software trackers can be wiped or rolled back.',
        'A small array of volatile analog cells records how much identifying information each class of destination has already received. Each row decays with a time constant matched to that destination’s retention period. Cells can only be raised by a one-way driver, and a read-only check with current-mode maximum circuits holds any upload that would cross a re-identification threshold.',
        'Paired cells with different thermal activation energies catch attempts to speed up forgetting by heating the chip. In simulation across 300 users and about 9,500 uploads, it allowed 37 re-identification events against 2,734 for per-upload filtering, with 2.2 times less energy per decision.'],
     w:'Dr. Hemanta Kumar Sahu, Kaniesh E, Eraiyanbu B'},
    {no:'202641136706', filed:'16 Nov 2026', cat:'Sustainability',
     t:'Access-Switched Analyzer with Pressure-Balanced Reversible Medium Cartridge for Hot Process Liquids',
     s:'Measures, at process temperature and pressure, how well a medium stops fouling in hydrothermal carbonization water.',
     d:['Recycling hydrothermal carbonization process water saves carbon and heat, but dissolved intermediates polymerize into secondary char that coats reactor walls and heat exchangers. Cooling a sample to test it changes the very chemistry that causes fouling.',
        'One hot capture is split, without flashing, into a switched and a reference inventory, each with a deposition witness. A removal medium sits in a cartridge behind a pressure-balanced barrier that opens and closes with no dynamic seal. The medium’s effect comes from the change in the log ratio of the two deposition rates each time the barrier switches, so composition, temperature and sensor drift cancel out.'],
     w:'Dr. Kavitha Sambasivam, Eraiyanbu B, Vasunthra Thamarai'},
    {no:'202641136705', filed:'16 Nov 2026', cat:'Sustainability',
     t:'System for Sorting Textile Articles by Resistance-Moisture Exponent Across an Applied Humidity Change',
     s:'Sorts textile waste by how its fibres respond to humidity, not by how they look.',
     d:['Fibre-to-fibre recycling needs feedstock sorted by composition, but near-infrared sorters read only the surface and are fooled by dyes, prints and coatings.',
        'Garments pass a reading station, a humid zone and a second station. At each, a microwave resonator measures moisture and roller electrodes measure resistance. The resistance-moisture exponent from the change between readings identifies the fibre family, and a diverter routes the garment. It also estimates blend share and flags damp or soiled items it can’t classify confidently.'],
     w:'Dr. Kavitha Sambasivam, Deepak R, Eraiyanbu B'},
    {no:'202641136593', filed:'15 Nov 2026', cat:'Manufacturing AI',
     t:'System and Method for Automated Leather Hide Inspection and Cutting Layout Optimisation',
     s:'Edge AI that grades every part of a hide and cuts around defects in proportion to how sure it is.',
     d:['Scars, insect bites, grain damage and stains are scattered unevenly across every hide, and inspection and layout are still mostly done by eye in clusters like Ambur, Ranipet and Vaniyambadi.',
        'An embedded edge processor turns a calibrated hide image into a per-pixel defect map and a per-pixel uncertainty map. Each order’s grade profile sets severity thresholds and acceptable uncertainty. A nesting engine places patterns using a cost that combines geometric fit, defect severity and an uncertainty penalty that rises smoothly to full exclusion at the order’s tolerance, then exports the plan to a CNC cutter.'],
     w:'Prof. Sunanda Saha, Prof. Adrija Bhattacharya, R. Rohith Kumar'},
    {no:'202641124647', filed:'15 Oct 2026', cat:'RF & Sensing',
     t:'Passive Sensor Tag Having Dual Stochastic Breakdown Branches Sharing a Common Charge Storage Node',
     s:'A battery-free chipless tag whose reading does not depend on how far away the reader is.',
     d:['Passive tags run on harvested RF energy, so their readings drift whenever incident power changes with distance, orientation or surroundings.',
        'This tag has two matched branches drawing charge from one shared storage node. Each holds a stochastic breakdown element that fires at noise-randomised intervals and triggers a backscatter pulse. One branch carries the sensing element, the other a fixed reference. Because both see the same node and the same threshold noise, the ratio of their firing rates cancels incident power and tracks only the measurand.',
        'No clock, no assigned ID code, no battery.'],
     w:'Dr. Hemanta Kumar Sahu, Angad Reddy, Niranjana Sridhar, Richard Prince'},
    {no:'202641124648', filed:'15 Oct 2026', cat:'Hardware Security',
     t:'Method of Certifying an Electronic Component by Cross-Modal Interface Consistency Testing',
     s:'Catches counterfeit and tampered chips by checking whether all their interfaces agree on one physical state.',
     d:['Most chip verification checks each interface on its own, so an attacker only has to imitate each one separately.',
        'Every interface on a die is shaped by the same operating state: temperature, supply voltage, process variation. A probe stimulates the timing-domain and amplitude-domain interfaces, fits a shared operating-state vector with inverse-variance weighting, and computes a cross-modal consistency residual. If it exceeds the bound learned at enrolment, the part fails, even when every interface passes on its own.',
        'It needs no permanent modification to the device.'],
     w:'Dr. Hemanta Kumar Sahu, Angad Reddy, Niranjana Sridhar, Richard Prince'},
    {no:'202641125346', filed:'21 Oct 2026', cat:'Instrumentation',
     t:'Apparatus and Method for Optically Qualified Incremental Impedance Measurement of a Compacted Particulate Specimen',
     s:'Pairs optical deformation imaging with impedance sensing to decide whether an electrical reading can be trusted.',
     d:['Measures the electrical response of compacted particulate materials under incremental loading.',
        'Optical deformation imaging is synchronised with complex impedance measurements over several spatially sensitive current patterns. The system spots local particle rearrangements and qualifies each electrical change as physically valid before accepting it.'],
     w:'Dr. Kavitha Sambasivam, Vishnu Priya, Eraiyanbu B'},
    {no:'202641125329', filed:'21 Oct 2026', cat:'Sustainability',
     t:'Biochar Provenance Verification System Using Paired Conversion-Yield and Optical-Reflectance Severity Determinations',
     s:'Verifies a biochar batch’s declared feedstock and pyrolysis severity at the point of receipt.',
     d:['Combines two complementary measurements, conversion yield and optical reflectance, to estimate carbonisation severity.',
        'Disagreement between the two flags inconsistent declarations and possible blends, making biochar assessment at the receiving stage more transparent.'],
     w:'Dr. Kavitha Sambasivam, Eraiyanbu B, Vishnu Priya, Deepak R'},
    {no:'202641115862', filed:'28 Sep 2026', cat:'Product Design',
     t:'Deployable Parting-Vane Apparatus for Identification-Driven Presentation of a Selected Item from a Flexible Container',
     s:'A smart bag that parts its contents to present the exact book or file you asked for.',
     d:['Sensors identify each upright item and its position. Choose one by app, voice or schedule, and deployable supports open clearance around it while steadying its neighbours.',
        'During transport the mechanism doubles as a semi-rigid internal frame, and safety sensing stops motion on obstruction or abnormal load.',
        'Concept by Sachin T. Ponharish led the mechanical design and drafted the patent.'],
     w:'Sachin T (ideator)'},
    {no:'202641102292', filed:'25 Aug 2026', cat:'Healthcare AI',
     t:'Privacy-Preserving Federated Learning System with Minority Synthesis for Robust Multi-Institutional Clinical Predictions',
     s:'Hospitals train one clinical model together without ever sharing raw patient data.',
     d:['Combines conditional generative models for synthetic minority-class data with differential privacy and secure aggregation.',
        'A minority-aware aggregation step weights each update by effective sample count, minority-class representation and update consistency. It also supports heterogeneous clinical modalities, low-rank adapters for efficient communication, and optional machine unlearning.'],
     w:'Under the guidance of Prof. Kathiravan Srinivasan'},
    {no:'202641076802', filed:'21 Jun 2026', cat:'Smart Buildings',
     t:'Vision-Augmented Multi-Elevator Dispatch System with Predictive AI Control',
     s:'Elevators that see the lobby, predict demand and prioritise accessibility and emergencies.',
     d:['Brings together computer vision, predictive intelligence, smartphone proximity detection, accessibility recognition, emergency detection and federated learning to optimise dispatch while protecting privacy.'],
     w:'Danush P (original concept)'},
    {no:'202641075276', filed:'18 Jun 2026', cat:'Food & AI',
     t:'Multimodal Vision and Sensor Fusion Smart Cabinet for Automated Fruit Analysis and Personalised Dietary Recommendation',
     s:'A kitchen cabinet that recognises produce, judges ripeness and weight, and suggests what to eat.',
     d:['Deep learning, gas sensing and distributed force sensing identify fruits and vegetables, locate them, assess ripeness, estimate weight and compute nutrition, then turn the result into personalised dietary advice.'],
     w:'Dr. G. M. Karthik (mentor); Krishn Sumit Agarwal, Tharakesharasu Thennarasu, Karunakaram Nitya Ramita, Ark Khandelwal'},
    {no:'202641074228', filed:'15 Jun 2026', cat:'Human Sensing',
     t:'Multimodal Stress Detection System Using Instrumented Computer Input Devices',
     s:'KeyStress reads stress from the keyboard and mouse you already use, with no wearables and no cloud.',
     d:['Fuses keystroke dynamics, force sensing, electrodermal activity and IMU data from an instrumented keyboard and pointing device.',
        'It detects stress in real time, identifies its predominant source, computes a composite score and delivers adaptive interventions, all processed on-device.'],
     w:''},
    {no:'202641068131', filed:'30 May 2026', cat:'Water',
     t:'Adaptive Water Quality Gating Apparatus with Predictive Membrane Protection',
     s:'A smart gate that stops bad water before it reaches a home RO membrane.',
     d:['Continuously monitors TDS, pH and temperature. Adaptive thresholds and temporal pattern analysis decide whether incoming water is fit to filter and close the flow if not, cutting premature membrane wear, maintenance and downtime.'],
     w:'Dr. Jayakumar K, Richard Prince'},
    {no:'202641058588', filed:'8 May 2026', cat:'Healthcare AI',
     t:'Distributed Public-Health Surveillance System for Privacy-Preserving Detection of Emerging Clinical Event Patterns',
     s:'Federated early-warning for outbreaks across many hospitals, without moving patient records.',
     d:['Facilities keep data local and contribute encrypted model updates. The system flags abnormal clinical patterns, supports spatio-temporal outbreak detection and generates decision-support outputs for clinicians.'],
     w:''},
    {no:'202641064003', filed:'21 May 2026', cat:'Energy',
     t:'Machine-Learning-Powered IoT-Based Sustainable Home Energy Management System',
     s:'Predicts household demand and schedules appliances around solar, tariffs and comfort.',
     d:['Monitors usage, occupancy, environment, renewable availability and grid parameters. A hybrid edge-cloud architecture forecasts demand, schedules appliances, detects abnormal consumption and minimises cost.'],
     w:''},
    {no:'202641053872', filed:'28 Apr 2026', cat:'Water',
     t:'Automated Hard Water to Soft Water Conversion and Vending System',
     s:'Unattended softening and dispensing with load-cell accuracy and transaction validation.',
     d:['Load-cell measurement, controlled chemical dosing and regulated flow run under microcontroller closed-loop control, with overflow protection and abnormal-condition detection for safe unattended use.'],
     w:'Dr. Malaya Kumar Hota, Dr. Jayakumar K'},
    {no:'202641059404', filed:'10 May 2026', cat:'RF & Sensing',
     t:'Portable Wind Field Measurement System with Bird Drift Prediction',
     s:'A triangular sensor array that maps local 2-D wind vectors and predicts how birds will drift.',
     d:['Multiple wind sensing elements in a triangular arrangement give wind magnitude, direction and spatial variation, with applications in aviation safety, wildlife monitoring and environmental studies.'],
     w:'Dr. T. Poornima, Richard Prince'},
    {no:'202641031032', filed:'15 Mar 2026', cat:'Smart Buildings',
     t:'Smart Classroom Attendance System with RFID Detection, Camera Verification, Blockchain Logging and Occupancy-Based Energy Control',
     s:'Attendance that can’t be proxied, and a classroom that switches itself off when empty.',
     d:['RFID detection marks each student, and camera verification confirms the person carrying the tag is really there.',
        'Every record is written to a tamper-evident blockchain log, while room occupancy drives lighting and power so empty classrooms stop wasting energy.'],
     w:''}
  ];
  P.sort(function(a,b){ return b.no - a.no; });

  function when(p){ return p.pub ? 'Published ' + p.pub : 'Filed ' + p.filed; }
  function esc(s){ return s.replace(/&(?!\w+;)/g,'&amp;'); }
  function card(p, delay){
    return '<article class="pc" data-no="'+p.no+'" style="--c:'+COLOURS[p.cat]+'" data-r data-d="'+(delay||0)+'">'+
      '<span class="tag">'+esc(p.cat)+'</span><h3><button type="button" aria-haspopup="dialog">'+esc(p.t)+'</button></h3><p>'+esc(p.s)+'</p>'+
      '<span class="no"><span>IN '+p.no+'<br>'+when(p)+'</span><span class="plus" aria-hidden="true">+</span></span></article>';
  }

  document.addEventListener('DOMContentLoaded', function(){
    var root = document.documentElement;
    var $ = function(id){ return document.getElementById(id); };

    /* ---------- reveals ---------- */
    var io = new IntersectionObserver(function(es){
      es.forEach(function(en){ if(en.isIntersecting){ en.target.style.setProperty('--d', en.target.dataset.d||0); en.target.classList.add('in'); io.unobserve(en.target); } });
    }, {threshold:.08, rootMargin:'0px 0px -5% 0px'});
    function watch(){ document.querySelectorAll('[data-r]:not(.in),.bars:not(.in)').forEach(function(el){ io.observe(el); }); }

    /* ---------- patents on the Overview rail ---------- */
    var rail = $('rail');
    if (rail){
      /* eight different fields, newest first */
      var seen = {}, pick = P.filter(function(p){ if(seen[p.cat]) return false; seen[p.cat]=1; return true; }).slice(0,8);
      rail.innerHTML = pick.map(function(p,i){ return card(p, i%3); }).join('');
      var rb = document.querySelectorAll('[data-rail]');
      var ends = function(){ rb[0].disabled = rail.scrollLeft < 8; rb[1].disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 8; };
      rb.forEach(function(b){ b.addEventListener('click', function(){ rail.scrollBy({left:(+b.dataset.rail)*378, behavior: reduce?'auto':'smooth'}); }); });
      rail.addEventListener('scroll', ends, {passive:true}); ends();
    }

    /* ---------- patents page: search, filter, sort, show more ---------- */
    var grid = $('pgrid');
    if (grid){
      var chips = $('chips'), q = $('q'), sort = $('sort'), more = $('more'), count = $('count');
      var tally = {}; P.forEach(function(p){ tally[p.cat] = (tally[p.cat]||0) + 1; });
      var cats = Object.keys(tally).sort(function(a,b){ return tally[b]-tally[a] || a.localeCompare(b); });
      var cat = 'All', all = false;
      chips.innerHTML = ['All'].concat(cats).map(function(c){ return '<button type="button" class="chip'+(c==='All'?' on':'')+'" aria-pressed="'+(c==='All')+'" data-cat="'+esc(c)+'">'+esc(c)+'</button>'; }).join('');
      var hay = function(p){ return [p.no,p.t,p.s,p.cat,p.w].concat(p.d).join(' ').toLowerCase(); };
      var render = function(){
        var words = q.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
        var list = P.filter(function(p){ if (cat!=='All' && p.cat!==cat) return false; var h = hay(p); return words.every(function(w){ return h.indexOf(w)>-1; }); });
        if (sort.value==='old') list.reverse();
        if (sort.value==='field') list.sort(function(a,b){ return a.cat.localeCompare(b.cat) || b.no-a.no; });
        var cap = mid.matches ? 12 : 6, n = all ? list.length : Math.min(cap, list.length);
        grid.innerHTML = list.slice(0,n).map(function(p,i){ return card(p, i%3); }).join('');
        var last = grid.lastElementChild;
        if (last && list.length > 1){
          if (n%3===1 && n>3) last.classList.add('w3'); if (n%3===2 && n>3) last.classList.add('w2'); if (n%2===1) last.classList.add('m2');
        }
        more.hidden = n >= list.length;
        more.textContent = 'Show all ' + list.length;
        count.textContent = list.length ? 'Showing ' + n + ' of ' + list.length + (list.length===1?' patent':' patents') : 'No patents match that. Try another word or field.';
        watch();
      };
      chips.addEventListener('click', function(e){
        var b = e.target.closest('.chip'); if(!b) return;
        cat = b.dataset.cat; all = false;
        chips.querySelectorAll('.chip').forEach(function(x){ x.classList.toggle('on', x===b); x.setAttribute('aria-pressed', x===b); });
        render();
      });
      q.addEventListener('input', function(){ all = false; render(); });
      sort.addEventListener('change', render);
      more.addEventListener('click', function(){
        var had = grid.children.length; all = true; render();
        var next = grid.children[had]; if (next) next.querySelector('button').focus({preventScroll:true});
      });
      if (mid.addEventListener) mid.addEventListener('change', render);
      render();

      var bars = $('bars'), mx = tally[cats[0]];
      bars.innerHTML = cats.map(function(k,i){ return '<div class="bar" style="--c:'+COLOURS[k]+';--w:'+(tally[k]/mx*100)+'%;--d:'+i+'"><span>'+esc(k)+'</span><span class="track"><span class="fill"></span></span><b>'+tally[k]+'</b></div>'; }).join('');
    }

    /* ---------- patent pop-up: a native dialog, so focus is trapped and returned ---------- */
    var sheet = null;
    function closeSheet(){
      if (!sheet || !sheet.open || sheet.classList.contains('closing')) return;
      sheet.classList.add('closing');
      setTimeout(function(){ sheet.classList.remove('closing'); sheet.close(); }, reduce ? 0 : 260);
    }
    function openSheet(p){
      if (!sheet){
        sheet = document.createElement('dialog'); sheet.className = 'sheet'; sheet.setAttribute('aria-labelledby','sheet-t');
        document.body.appendChild(sheet);
        sheet.addEventListener('cancel', function(e){ e.preventDefault(); closeSheet(); });
        sheet.addEventListener('close', function(){ root.style.overflow = ''; });
        sheet.addEventListener('click', function(e){ if (e.target===sheet || e.target.closest('.x')) closeSheet(); });
      }
      var dates = (p.filed ? '<div><dt>Filed</dt><dd>'+p.filed+'</dd></div>' : '') + (p.pub ? '<div><dt>Published</dt><dd>'+p.pub+'</dd></div>' : '');
      sheet.innerHTML = '<button type="button" class="x" aria-label="Close">✕</button>'+
        '<span class="eyebrow" style="color:'+COLOURS[p.cat]+'">'+esc(p.cat)+'</span><h2 id="sheet-t">'+esc(p.t)+'</h2>'+
        p.d.map(function(x){ return '<p>'+esc(x)+'</p>'; }).join('')+
        (p.no==='202641068131' && !/water-gate/.test(location.pathname) ? '<p><a class="more" href="water-gate.html">See the prototype</a></p>' : '')+
        '<dl class="meta"><div><dt>Application No.</dt><dd>'+p.no+'</dd></div>'+dates+
        (p.filed && p.pub ? '<div><dt>Status</dt><dd>Published, Indian Patent Office</dd></div>' : '')+
        (p.w ? '<div style="grid-column:1/-1"><dt>With</dt><dd>'+esc(p.w)+'</dd></div>' : '')+
        (p.filed && p.pub ? '' : '<div style="grid-column:1/-1"><dt>Status</dt><dd>Published, Indian Patent Office</dd></div>')+'</dl>';
      root.style.overflow = 'hidden';
      sheet.showModal(); sheet.scrollTop = 0;
    }
    function find(no){ return P.filter(function(p){ return p.no===no; })[0]; }
    document.addEventListener('click', function(e){
      var c = e.target.closest('.pc,[data-patent]'); if (!c) return;
      e.preventDefault(); openSheet(find(c.dataset.no || c.dataset.patent));
    });
    if (grid && /^#\d+$/.test(location.hash) && find(location.hash.slice(1))) openSheet(find(location.hash.slice(1)));

    /* ---------- navigation ---------- */
    var nav = document.querySelector('.nav'), burger = nav.querySelector('.burger');
    function menu(open){ nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); }
    burger.addEventListener('click', function(){ menu(!nav.classList.contains('open')); });
    nav.querySelector('.tabs').addEventListener('click', function(e){ if (e.target.closest('a')) menu(false); });
    document.addEventListener('keydown', function(e){ if (e.key==='Escape' && nav.classList.contains('open')){ menu(false); burger.focus(); } });
    document.addEventListener('click', function(e){ if (nav.classList.contains('open') && !nav.contains(e.target)) menu(false); });
    nav.addEventListener('focusin', function(){ nav.classList.remove('hide'); });

    /* ---------- counters ---------- */
    var cio = new IntersectionObserver(function(es){
      es.forEach(function(en){
        if (!en.isIntersecting) return; cio.unobserve(en.target);
        var el = en.target, to = +el.dataset.count, t0 = null, dur = 1200;
        if (reduce) return;
        (function step(t){ if (t0===null) t0 = t; var k = Math.min(1,Math.max(0,(t-t0)/dur)); el.firstChild.nodeValue = Math.round(to*(1-Math.pow(1-k,4))); if (k<1) requestAnimationFrame(step); })(performance.now());
      });
    },{threshold:.6});
    document.querySelectorAll('[data-count]').forEach(function(el){ cio.observe(el); });

    /* ---------- scroll-linked: nav hides on the way down, words light up ---------- */
    var seq = document.querySelector('.words'), lit = seq ? [].slice.call(seq.querySelectorAll('.w')) : [], lastY = window.scrollY, tick = false;
    function onScroll(){
      tick = false;
      var y = window.scrollY, vh = innerHeight;
      if (y > lastY + 6 && y > 300 && !nav.classList.contains('open') && !nav.contains(document.activeElement)) nav.classList.add('hide');
      else if (y < lastY - 6 || y < 60) nav.classList.remove('hide');
      lastY = y;
      if (lit.length && wide.matches){
        var r = seq.getBoundingClientRect(), k = Math.min(.999, Math.max(0, (vh*.45 - r.top) / (r.height - vh*.55)));
        var idx = Math.floor(k * (lit.length + .6));
        lit.forEach(function(w,i){ w.classList.toggle('on', i < idx || (i===idx && r.top < vh*.45)); });
      }
    }
    window.addEventListener('scroll', function(){ if (!tick){ tick = true; requestAnimationFrame(onScroll); } }, {passive:true});
    onScroll();

    /* ---------- pointer tilt and spotlight ---------- */
    if (!reduce && matchMedia('(hover:hover) and (pointer:fine)').matches){
      document.addEventListener('pointermove', function(e){
        var c = e.target.closest && e.target.closest('.pc,.card,.step,.stat,.cbox'); if (!c) return;
        var r = c.getBoundingClientRect(), x = (e.clientX-r.left)/r.width, y = (e.clientY-r.top)/r.height;
        c.style.setProperty('--mx', (x*100)+'%'); c.style.setProperty('--my', (y*100)+'%');
        var a = Math.min(1, 380/r.width);
        c.style.transform = 'perspective(900px) rotateX('+((.5-y)*5*a)+'deg) rotateY('+((x-.5)*7*a)+'deg) translateY(-4px)';
      });
      document.addEventListener('pointerout', function(e){ var c = e.target.closest && e.target.closest('.pc,.card,.step,.stat,.cbox'); if (c && !c.contains(e.relatedTarget)) c.style.transform = ''; });
      document.querySelectorAll('.btn').forEach(function(b){
        b.addEventListener('pointermove', function(e){ var r = b.getBoundingClientRect(); b.style.transform = 'translate('+((e.clientX-r.left-r.width/2)*.18)+'px,'+((e.clientY-r.top-r.height/2)*.25)+'px)'; });
        b.addEventListener('pointerleave', function(){ b.style.transform = ''; });
      });
    }

    /* ---------- title card: small photos fly in and form the portrait ---------- */
    var mo = $('mosaic');
    if (mo && !reduce && !document.hidden && window.scrollY < 200){
      var pic = mo.querySelector('img'), raw = mo.dataset.tiles.split(','), PAD = .45, cvs = document.createElement('canvas');
      mo.classList.add('wait');
      var fail = setTimeout(function(){ mo.classList.remove('wait'); }, 6000);
      (pic.decode ? pic.decode() : Promise.resolve()).then(function(){
        var bw = mo.clientWidth, bh = mo.clientHeight, dp = Math.min(1.5, window.devicePixelRatio||1), G = 96, U = pic.naturalWidth/G, z = bw/pic.naturalWidth, x = cvs.getContext('2d'), T = [], i;
        cvs.width = bw*(1+2*PAD)*dp; cvs.height = bh*(1+2*PAD)*dp; cvs.setAttribute('aria-hidden','true'); mo.appendChild(cvs);
        for (i=0; i<raw.length; i+=3){
          var s = raw[i+2]*U, px = raw[i]*U, py = raw[i+1]*U, ux = (px+s/2)/(G*U)-.5, uy = (py+s/2)/(G*U)-.4, far = Math.hypot(ux,uy), an = Math.atan2(uy,ux) + (Math.random()-.5)*1.6, r = .35+Math.random()*.5;
          T.push({x:px, y:py, s:s, dx:Math.cos(an)*r*bw, dy:Math.sin(an)*r*bh, a:(Math.random()-.5)*2.4, t:Math.max(0,.75-far)*.75+Math.random()*.45});
        }
        T.sort(function(p,q){ return p.t-q.t; });
        var t0 = null;
        var frame = function(now){
          if (t0 === null) t0 = now; var t = (now-t0)/1000, busy = false;
          x.setTransform(dp,0,0,dp,0,0); x.clearRect(0,0,bw*2,bh*2);
          T.forEach(function(p){
            var k = Math.min(1, Math.max(0,(t-p.t)/1.15)); if (k < 1) busy = true; if (k <= 0) return;
            var e = 1-Math.pow(1-k,4), q = 1-e, w = p.s*z*(1+q*1.3), cx = bw*PAD+(p.x+p.s/2)*z+p.dx*q, cy = bh*PAD+(p.y+p.s/2)*z+p.dy*q, c = Math.cos(p.a*q), n = Math.sin(p.a*q);
            x.globalAlpha = Math.min(1,k*3); x.setTransform(dp*c,dp*n,-dp*n,dp*c,cx*dp,cy*dp); x.drawImage(pic,p.x,p.y,p.s,p.s,-w/2,-w/2,w+.4,w+.4);
          });
          if (busy && t < 5) requestAnimationFrame(frame);
          else { clearTimeout(fail); mo.classList.remove('wait'); mo.classList.add('done'); setTimeout(function(){ cvs.remove(); }, 500); }
        };
        requestAnimationFrame(frame);
      }).catch(function(){ clearTimeout(fail); mo.classList.remove('wait'); });
    }

    /* ---------- problem box: writes an email, stores nothing ---------- */
    var pf = $('pform');
    if (pf){
      var what = $('p-what'), say = $('p-say'), err = $('p-err'), TO = 'ponharish2007@gmail.com', SUB = 'A problem for your box';
      var letter = function(){
        var t = what.value.trim(); if (!t){ err.textContent = 'Write the problem first. One line is enough.'; what.setAttribute('aria-invalid','true'); what.focus(); return ''; }
        var at = pf.querySelector('input[name=place]:checked');
        return 'Hi Ponharish,\n\nHere is something that doesn’t work:\n\n' + t + (at ? '\n\nWhere: ' + at.value : '') + '\n';
      };
      what.addEventListener('input', function(){ err.textContent = ''; what.removeAttribute('aria-invalid'); });
      var drop = function(){ pf.classList.remove('drop'); void pf.offsetWidth; pf.classList.add('drop'); setTimeout(function(){ pf.classList.remove('drop'); }, reduce ? 0 : 1700); };
      pf.addEventListener('submit', function(e){
        e.preventDefault(); var b = letter(); if (!b) return; drop();
        setTimeout(function(){
          location.href = 'mailto:' + TO + '?subject=' + encodeURIComponent(SUB) + '&body=' + encodeURIComponent(b);
          say.textContent = 'Your email app should be open now. Press send there to finish. If nothing opened, use Gmail or copy the text.';
        }, reduce ? 0 : 750);
      });
      $('p-gmail').addEventListener('click', function(){
        var b = letter(); if (!b) return;
        window.open('https://mail.google.com/mail/?view=cm&fs=1&to=' + TO + '&su=' + encodeURIComponent(SUB) + '&body=' + encodeURIComponent(b), '_blank', 'noopener'); drop();
        say.textContent = 'Gmail opened in a new tab. Press send there to finish.';
      });
      $('p-copy').addEventListener('click', function(){
        var b = letter(); if (!b) return;
        var ok = function(){ say.textContent = 'Copied. Paste it into a message to ' + TO + '.'; }, no = function(){ what.select(); say.textContent = 'Select the text, copy it and send it to ' + TO + '.'; };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(b).then(ok, no); else no();
      });
    }

    /* ---------- Water Gate illustration ---------- */
    var demo = $('gate');
    if (demo){
      var tds = $('tds'), ph = $('ph'), tmp = $('tmp'), state = $('gstate'), why = $('gwhy');
      var LIM = {tds:500, lo:6.5, hi:8.5, tmp:35};
      var gate = function(){
        var a = +tds.value, b = +ph.value, c = +tmp.value, bad = [];
        $('tds-o').textContent = a + ' ppm'; $('ph-o').textContent = b.toFixed(1); $('tmp-o').textContent = c + ' °C';
        if (a > LIM.tds) bad.push('dissolved solids are too high');
        if (b < LIM.lo) bad.push('the water is too acidic'); if (b > LIM.hi) bad.push('the water is too alkaline');
        if (c > LIM.tmp) bad.push('the water is too warm');
        var shut = bad.length > 0; demo.classList.toggle('shut', shut);
        var s = shut ? 'Closed' : 'Open'; if (state.textContent !== s) state.textContent = s;
        var m = shut ? bad.join(', and ') + '. The membrane never sees it.' : 'All three readings are in range, so the water moves on to the membrane.';
        why.textContent = m.charAt(0).toUpperCase() + m.slice(1);
      };
      [tds,ph,tmp].forEach(function(el){ el.addEventListener('input', gate); }); gate();
    }

    watch();
    requestAnimationFrame(function(){ setTimeout(function(){ root.classList.add('loaded'); }, 60); });
    $('yr') && ($('yr').textContent = new Date().getFullYear());
  });
})();
