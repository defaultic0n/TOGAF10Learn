/* TOGAF 10 study content (exam-focused).
   Based on the TOGAF Standard, 10th Edition (The Open Group) and the exam summaries
   on opengroup.org. Always check the official Standard for exact wording.
   Edit freely. Each lesson is hand-written HTML; quiz items are in QUESTIONS. */

var D = {};

D.adm = `<figure class="diagram">
  <svg viewBox="0 0 520 510" role="img" aria-label="ADM cycle: Preliminary phase leads to phases A to H arranged in a loop around Requirements Management">
    <defs><marker id="adm-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="dg-ah"/></marker></defs>
    <circle cx="260" cy="280" r="185" class="dg-dash"/>
    <rect x="150" y="6" width="220" height="34" rx="17" class="dg-acc"/>
    <text x="260" y="28" class="dg-t dg-c">Preliminary Phase</text>
    <line x1="260" y1="40" x2="260" y2="70" class="dg-line" marker-end="url(#adm-ah)"/>
    <rect x="190" y="72" width="140" height="46" rx="10" class="dg-box"/><text x="260" y="100" class="dg-t dg-c">A · Vision</text>
    <rect x="321" y="126" width="140" height="46" rx="10" class="dg-box"/><text x="391" y="154" class="dg-t dg-c">B · Business</text>
    <rect x="375" y="257" width="140" height="46" rx="10" class="dg-box"/><text x="445" y="285" class="dg-t dg-c">C · Info Systems</text>
    <rect x="321" y="388" width="140" height="46" rx="10" class="dg-box"/><text x="391" y="416" class="dg-t dg-c">D · Technology</text>
    <rect x="190" y="442" width="140" height="46" rx="10" class="dg-box"/><text x="260" y="470" class="dg-t dg-c">E · Opportunities</text>
    <rect x="59" y="388" width="140" height="46" rx="10" class="dg-box"/><text x="129" y="416" class="dg-t dg-c">F · Migration</text>
    <rect x="5" y="257" width="140" height="46" rx="10" class="dg-box"/><text x="75" y="285" class="dg-t dg-c">G · Governance</text>
    <rect x="59" y="126" width="140" height="46" rx="10" class="dg-box"/><text x="129" y="154" class="dg-t dg-c">H · Change Mgmt</text>
    <circle cx="260" cy="280" r="62" class="dg-acc"/>
    <text x="260" y="276" class="dg-t dg-c">Requirements</text>
    <text x="260" y="294" class="dg-t dg-c">Management</text>
  </svg>
  <figcaption>The ADM cycle. Phases A to H repeat, and Requirements Management at the centre feeds every phase.</figcaption>
</figure>`;

D.gap = `<figure class="diagram">
  <svg viewBox="0 0 520 260" role="img" aria-label="Baseline and target architectures feed a gap analysis, which outputs missing, changed and redundant items">
    <defs><marker id="gap-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="dg-ah"/></marker></defs>
    <rect x="20" y="30" width="150" height="56" rx="10" class="dg-box"/>
    <text x="95" y="54" class="dg-t dg-c">Baseline</text><text x="95" y="72" class="dg-s dg-c">As-is architecture</text>
    <rect x="350" y="30" width="150" height="56" rx="10" class="dg-box"/>
    <text x="425" y="54" class="dg-t dg-c">Target</text><text x="425" y="72" class="dg-s dg-c">To-be architecture</text>
    <line x1="170" y1="58" x2="212" y2="120" class="dg-line" marker-end="url(#gap-ah)"/>
    <line x1="350" y1="58" x2="308" y2="120" class="dg-line" marker-end="url(#gap-ah)"/>
    <rect x="170" y="120" width="180" height="56" rx="10" class="dg-acc"/>
    <text x="260" y="144" class="dg-t dg-c">Gap analysis</text><text x="260" y="162" class="dg-s dg-c">Compare the two</text>
    <line x1="260" y1="176" x2="260" y2="202" class="dg-line" marker-end="url(#gap-ah)"/>
    <rect x="100" y="204" width="320" height="46" rx="10" class="dg-box"/>
    <text x="260" y="223" class="dg-t dg-c">Missing · Changed · Redundant</text>
    <text x="260" y="242" class="dg-s dg-c">Feeds the work packages in Phase E</text>
  </svg>
  <figcaption>Gap analysis in Phases B to D. Compare the baseline with the target to see what must change.</figcaption>
</figure>`;

D.efgh = `<figure class="diagram">
  <svg viewBox="0 0 560 140" role="img" aria-label="Phases E, F, G and H in sequence, with a loop from H back to E">
    <defs><marker id="efh-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="dg-ah"/></marker></defs>
    <path d="M484 40 V22 H70 V40" class="dg-line" marker-end="url(#efh-ah)"/>
    <text x="277" y="14" class="dg-s dg-c">New ADM cycle, where change requires it</text>
    <rect x="8" y="40" width="124" height="50" rx="10" class="dg-box"/><text x="70" y="70" class="dg-t dg-c">E · Opportunities</text>
    <rect x="146" y="40" width="124" height="50" rx="10" class="dg-box"/><text x="208" y="70" class="dg-t dg-c">F · Migration</text>
    <rect x="284" y="40" width="124" height="50" rx="10" class="dg-box"/><text x="346" y="70" class="dg-t dg-c">G · Governance</text>
    <rect x="422" y="40" width="124" height="50" rx="10" class="dg-box"/><text x="484" y="70" class="dg-t dg-c">H · Change Mgmt</text>
    <line x1="132" y1="65" x2="144" y2="65" class="dg-line" marker-end="url(#efh-ah)"/>
    <line x1="270" y1="65" x2="282" y2="65" class="dg-line" marker-end="url(#efh-ah)"/>
    <line x1="408" y1="65" x2="420" y2="65" class="dg-line" marker-end="url(#efh-ah)"/>
    <text x="70" y="110" class="dg-s dg-c">Work packages</text><text x="70" y="126" class="dg-s dg-c">Gap consolidation</text>
    <text x="208" y="110" class="dg-s dg-c">Migration plan</text><text x="208" y="126" class="dg-s dg-c">Prioritised roadmap</text>
    <text x="346" y="110" class="dg-s dg-c">Arch. contract</text><text x="346" y="126" class="dg-s dg-c">Compliance checks</text>
    <text x="484" y="110" class="dg-s dg-c">Change requests</text><text x="484" y="126" class="dg-s dg-c">Re-enter the cycle</text>
  </svg>
  <figcaption>Phases E to H in sequence, with the outputs of each phase underneath. Requirements Management runs alongside all of them.</figcaption>
</figure>`;

D.bdat = `<figure class="diagram">
  <svg viewBox="0 0 520 230" role="img" aria-label="Four architecture domains: Business, Data, Application, Technology, with the phase that develops each">
    <rect x="10" y="10" width="250" height="100" rx="12" class="dg-box"/>
    <text x="135" y="44" class="dg-t dg-c">Business</text><text x="135" y="66" class="dg-s dg-c">Processes, capabilities, organisation</text><text x="135" y="88" class="dg-s dg-c">Phase B</text>
    <rect x="260" y="10" width="250" height="100" rx="12" class="dg-box"/>
    <text x="385" y="44" class="dg-t dg-c">Data</text><text x="385" y="66" class="dg-s dg-c">Information the enterprise needs</text><text x="385" y="88" class="dg-s dg-c">Phase C</text>
    <rect x="10" y="120" width="250" height="100" rx="12" class="dg-box"/>
    <text x="135" y="154" class="dg-t dg-c">Application</text><text x="135" y="176" class="dg-s dg-c">Systems that process the data</text><text x="135" y="198" class="dg-s dg-c">Phase C</text>
    <rect x="260" y="120" width="250" height="100" rx="12" class="dg-box"/>
    <text x="385" y="154" class="dg-t dg-c">Technology</text><text x="385" y="176" class="dg-s dg-c">Platforms and infrastructure</text><text x="385" y="198" class="dg-s dg-c">Phase D</text>
  </svg>
  <figcaption>BDAT: the four architecture domains and the ADM phase that develops each. Data and Application are both covered in Phase C.</figcaption>
</figure>`;

D.levels = `<figure class="diagram">
  <svg viewBox="0 0 520 230" role="img" aria-label="Strategic, Segment and Capability levels shown as nested boxes">
    <rect x="10" y="10" width="500" height="210" rx="14" class="dg-box"/>
    <text x="28" y="36" class="dg-t">Strategic</text><text x="28" y="54" class="dg-s">Enterprise-wide direction</text>
    <rect x="60" y="70" width="400" height="140" rx="12" class="dg-acc"/>
    <text x="80" y="96" class="dg-t">Segment</text><text x="80" y="114" class="dg-s">A major business unit or domain</text>
    <rect x="110" y="130" width="300" height="70" rx="10" class="dg-box"/>
    <text x="130" y="156" class="dg-t">Capability</text><text x="130" y="176" class="dg-s">A specific capability or solution area</text>
  </svg>
  <figcaption>Architecture levels are nested, from broadest (Strategic) to narrowest (Capability).</figcaption>
</figure>`;

D.abb = `<figure class="diagram">
  <svg viewBox="0 0 520 230" role="img" aria-label="An Architecture Building Block is implemented by two Solution Building Blocks">
    <defs><marker id="abb-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="dg-ah"/></marker></defs>
    <rect x="130" y="10" width="260" height="60" rx="10" class="dg-acc"/>
    <text x="260" y="36" class="dg-t dg-c">Architecture Building Block</text><text x="260" y="56" class="dg-s dg-c">e.g. Identity and access management</text>
    <line x1="200" y1="70" x2="125" y2="138" class="dg-line" marker-end="url(#abb-ah)"/>
    <line x1="320" y1="70" x2="395" y2="138" class="dg-line" marker-end="url(#abb-ah)"/>
    <text x="260" y="104" class="dg-s dg-c">implemented by</text>
    <rect x="10" y="140" width="230" height="60" rx="10" class="dg-box"/>
    <text x="125" y="166" class="dg-t dg-c">Solution Building Block</text><text x="125" y="186" class="dg-s dg-c">Product A (Vendor X)</text>
    <rect x="280" y="140" width="230" height="60" rx="10" class="dg-box"/>
    <text x="395" y="166" class="dg-t dg-c">Solution Building Block</text><text x="395" y="186" class="dg-s dg-c">Product B (Vendor Y)</text>
    <text x="260" y="224" class="dg-s dg-c">ABBs say what is needed. SBBs are the products that deliver it.</text>
  </svg>
  <figcaption>ABB vs SBB. The ABB is conceptual; the SBBs are concrete products or vendors. One ABB can have several SBBs.</figcaption>
</figure>`;

D.stakeholder = `<figure class="diagram">
  <svg viewBox="0 0 560 110" role="img" aria-label="Stakeholder has concerns, concerns are addressed by views, and a viewpoint sets the rules for a view">
    <defs><marker id="stk-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="dg-ah"/></marker></defs>
    <rect x="8" y="20" width="124" height="62" rx="10" class="dg-box"/>
    <text x="70" y="45" class="dg-t dg-c">Stakeholder</text><text x="70" y="66" class="dg-s dg-c">Has concerns</text>
    <rect x="148" y="20" width="124" height="62" rx="10" class="dg-box"/>
    <text x="210" y="45" class="dg-t dg-c">Concern</text><text x="210" y="66" class="dg-s dg-c">What matters</text>
    <rect x="288" y="20" width="124" height="62" rx="10" class="dg-acc"/>
    <text x="350" y="45" class="dg-t dg-c">View</text><text x="350" y="66" class="dg-s dg-c">Answers concerns</text>
    <rect x="428" y="20" width="124" height="62" rx="10" class="dg-box"/>
    <text x="490" y="45" class="dg-t dg-c">Viewpoint</text><text x="490" y="66" class="dg-s dg-c">Sets the rules</text>
    <line x1="132" y1="51" x2="146" y2="51" class="dg-line" marker-end="url(#stk-ah)"/>
    <line x1="272" y1="51" x2="286" y2="51" class="dg-line" marker-end="url(#stk-ah)"/>
    <line x1="428" y1="51" x2="414" y2="51" class="dg-line" marker-end="url(#stk-ah)"/>
  </svg>
  <figcaption>Stakeholders have concerns. A view addresses those concerns, and its viewpoint defines how that view is built.</figcaption>
</figure>`;

D.matrix = `<figure class="diagram">
  <svg viewBox="0 0 520 300" role="img" aria-label="Stakeholder map matrix: power against interest, giving four quadrants">
    <rect x="60" y="20" width="200" height="120" class="dg-box"/><text x="160" y="50" class="dg-t dg-c">Keep satisfied</text><text x="160" y="70" class="dg-s dg-c">High power, low interest</text>
    <rect x="260" y="20" width="200" height="120" class="dg-acc"/><text x="360" y="50" class="dg-t dg-c">Manage closely</text><text x="360" y="70" class="dg-s dg-c">High power, high interest</text>
    <rect x="60" y="140" width="200" height="120" class="dg-box"/><text x="160" y="170" class="dg-t dg-c">Monitor</text><text x="160" y="190" class="dg-s dg-c">Low power, low interest</text>
    <rect x="260" y="140" width="200" height="120" class="dg-box"/><text x="360" y="170" class="dg-t dg-c">Keep informed</text><text x="360" y="190" class="dg-s dg-c">Low power, high interest</text>
    <text x="260" y="284" class="dg-s dg-c">Interest in the architecture →</text>
    <text x="22" y="150" class="dg-s dg-c" transform="rotate(-90 22 150)">Power over the outcome →</text>
  </svg>
  <figcaption>The stakeholder map matrix plots power against interest. Each quadrant has a different engagement approach.</figcaption>
</figure>`;

D.repo = `<figure class="diagram">
  <svg viewBox="0 0 520 225" role="img" aria-label="Architecture Repository containing Architecture Landscape, Standards Information Base, Reference Library and Governance Log">
    <rect x="10" y="10" width="500" height="205" rx="14" class="dg-box"/>
    <text x="28" y="34" class="dg-t">Architecture Repository</text>
    <rect x="30" y="50" width="220" height="70" rx="10" class="dg-acc"/>
    <text x="140" y="78" class="dg-t dg-c">Architecture Landscape</text><text x="140" y="100" class="dg-s dg-c">Current and planned architectures</text>
    <rect x="270" y="50" width="220" height="70" rx="10" class="dg-acc"/>
    <text x="380" y="78" class="dg-t dg-c">Standards Information Base</text><text x="380" y="100" class="dg-s dg-c">Standards to follow</text>
    <rect x="30" y="130" width="220" height="70" rx="10" class="dg-acc"/>
    <text x="140" y="158" class="dg-t dg-c">Reference Library</text><text x="140" y="180" class="dg-s dg-c">Guidance, templates, patterns</text>
    <rect x="270" y="130" width="220" height="70" rx="10" class="dg-acc"/>
    <text x="380" y="158" class="dg-t dg-c">Governance Log</text><text x="380" y="180" class="dg-s dg-c">Governance decisions and compliance</text>
  </svg>
  <figcaption>The four parts of the Architecture Repository. The Landscape is shown at strategic, segment and capability levels.</figcaption>
</figure>`;

D.continuum = `<figure class="diagram">
  <svg viewBox="0 0 520 200" role="img" aria-label="Enterprise Continuum: two rows, Architecture and Solutions, each moving from Foundation to Organisation-specific">
    <defs><marker id="cont-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="dg-ah"/></marker></defs>
    <text x="171" y="35" class="dg-t dg-c">Foundation</text><text x="271" y="35" class="dg-t dg-c">Common</text>
    <text x="371" y="35" class="dg-t dg-c">Industry</text><text x="471" y="35" class="dg-t dg-c">Organisation</text>
    <rect x="8" y="60" width="108" height="48" rx="8" class="dg-acc"/><text x="62" y="84" class="dg-t dg-c">Architecture</text><text x="62" y="100" class="dg-s dg-c">Continuum</text>
    <rect x="8" y="116" width="108" height="48" rx="8" class="dg-acc"/><text x="62" y="140" class="dg-t dg-c">Solutions</text><text x="62" y="156" class="dg-s dg-c">Continuum</text>
    <rect x="124" y="60" width="94" height="48" rx="8" class="dg-box"/><text x="171" y="80" class="dg-s dg-c">Generic</text><text x="171" y="96" class="dg-s dg-c">patterns</text>
    <rect x="224" y="60" width="94" height="48" rx="8" class="dg-box"/><text x="271" y="80" class="dg-s dg-c">Shared</text><text x="271" y="96" class="dg-s dg-c">reference models</text>
    <rect x="324" y="60" width="94" height="48" rx="8" class="dg-box"/><text x="371" y="80" class="dg-s dg-c">Sector</text><text x="371" y="96" class="dg-s dg-c">standards</text>
    <rect x="424" y="60" width="94" height="48" rx="8" class="dg-box"/><text x="471" y="80" class="dg-s dg-c">Own</text><text x="471" y="96" class="dg-s dg-c">architecture</text>
    <rect x="124" y="116" width="94" height="48" rx="8" class="dg-box"/><text x="171" y="136" class="dg-s dg-c">Commodity</text><text x="171" y="152" class="dg-s dg-c">tools</text>
    <rect x="224" y="116" width="94" height="48" rx="8" class="dg-box"/><text x="271" y="136" class="dg-s dg-c">Shared</text><text x="271" y="152" class="dg-s dg-c">platforms</text>
    <rect x="324" y="116" width="94" height="48" rx="8" class="dg-box"/><text x="371" y="136" class="dg-s dg-c">Industry</text><text x="371" y="152" class="dg-s dg-c">solutions</text>
    <rect x="424" y="116" width="94" height="48" rx="8" class="dg-box"/><text x="471" y="136" class="dg-s dg-c">Bespoke</text><text x="471" y="152" class="dg-s dg-c">solutions</text>
    <line x1="124" y1="184" x2="500" y2="184" class="dg-line" marker-end="url(#cont-ah)"/>
    <text x="312" y="198" class="dg-s dg-c">Generic → organisation-specific</text>
  </svg>
  <figcaption>The Enterprise Continuum. Architecture assets (top row) and implementations (bottom row) both move from generic to organisation-specific. Cell examples are illustrative.</figcaption>
</figure>`;

D.cycleFlow = `<figure class="diagram">
  <svg viewBox="0 0 560 120" role="img" aria-label="Change requests route: maintenance changes update the architecture; major changes start a new ADM cycle">
    <defs><marker id="chg-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="dg-ah"/></marker></defs>
    <rect x="8" y="40" width="150" height="46" rx="10" class="dg-box"/><text x="83" y="68" class="dg-t dg-c">Change request (Phase H)</text>
    <line x1="158" y1="63" x2="200" y2="63" class="dg-line" marker-end="url(#chg-ah)"/>
    <rect x="200" y="20" width="150" height="40" rx="10" class="dg-acc"/><text x="275" y="45" class="dg-t dg-c">Maintenance change</text>
    <rect x="200" y="72" width="150" height="40" rx="10" class="dg-acc"/><text x="275" y="97" class="dg-t dg-c">Major change</text>
    <line x1="350" y1="40" x2="392" y2="40" class="dg-line" marker-end="url(#chg-ah)"/>
    <line x1="350" y1="92" x2="392" y2="92" class="dg-line" marker-end="url(#chg-ah)"/>
    <rect x="392" y="20" width="160" height="40" rx="10" class="dg-box"/><text x="472" y="45" class="dg-s dg-c">Update architecture only</text>
    <rect x="392" y="72" width="160" height="40" rx="10" class="dg-box"/><text x="472" y="97" class="dg-s dg-c">New Request for Architecture Work</text>
  </svg>
  <figcaption>Phase H routing. Maintenance changes update the existing architecture; major changes start a new ADM cycle.</figcaption>
</figure>`;

window.LESSONS = [
  {
    id: "intro",
    title: "1. TOGAF at a glance",
    minutes: 8,
    html: `
      <p>TOGAF (The Open Group Architecture Framework) is a method and set of supporting resources for developing enterprise architecture. It is <strong>not</strong> a specific architecture, tool or product.</p>
      <h3>What the TOGAF 10 Standard contains</h3>
      <ul>
        <li><strong>Fundamental Content:</strong> the core material. It covers the ADM, the Architecture Content Framework, the Enterprise Continuum and tools, and the Architecture Capability Framework. Focus your study here.</li>
        <li><strong>Series Guides:</strong> topic-specific supplements, such as business scenarios, digital transformation or agile. Level 1 and Level 2 questions draw mainly on Fundamental Content.</li>
      </ul>
      <h3>The five things to know first</h3>
      <table>
        <tr><th>Component</th><th>What it is</th><th>Where it is covered</th></tr>
        <tr><td>ADM</td><td>Step-by-step, iterative method</td><td>Lessons 2 to 7</td></tr>
        <tr><td>Architecture Content Framework</td><td>Types of work products: deliverables, artifacts, building blocks</td><td>Lesson 9</td></tr>
        <tr><td>Enterprise Continuum</td><td>Classifies architecture and solution assets from generic to specific</td><td>Lesson 11</td></tr>
        <tr><td>Architecture Repository</td><td>Stores architecture assets</td><td>Lesson 11</td></tr>
        <tr><td>Architecture Capability Framework</td><td>Governance, roles, skills, processes for running architecture</td><td>Lesson 12</td></tr>
      </table>
      <div class="card"><strong>Exam tip:</strong> the TOGAF Standard is the source of truth. When a question uses a precise term (for example "Architecture Contract" or "Statement of Architecture Work"), use the exact name, not a paraphrase.</div>
    `,
  },
  {
    id: "prelim",
    title: "2. Preliminary Phase",
    minutes: 12,
    html: `
      <p>The Preliminary Phase prepares the organisation to do architecture. It runs <em>before</em> the ADM cycle and is revisited whenever the capability itself needs to change.</p>
      <h3>Two objectives</h3>
      <ol>
        <li><strong>Determine the desired Architecture Capability:</strong> review the organisational context, scope the affected enterprise elements, identify the frameworks and methods that intersect with TOGAF, and set a maturity target.</li>
        <li><strong>Establish the Architecture Capability:</strong> define the Organisational Model for Enterprise Architecture, set up governance processes and resources, select and implement tools, and define the Architecture Principles.</li>
      </ol>
      <h3>Main steps</h3>
      <ol>
        <li>Scope the enterprise organisations impacted.</li>
        <li>Confirm governance and support frameworks.</li>
        <li>Define and establish the EA team and organisation.</li>
        <li>Identify and establish Architecture Principles.</li>
        <li>Tailor the TOGAF framework and any other selected frameworks.</li>
        <li>Develop a strategy and implementation plan for tools and techniques.</li>
      </ol>
      <h3>Key outputs</h3>
      <ul>
        <li>Tailored Architecture Framework</li>
        <li>Organisational Model for Enterprise Architecture</li>
        <li>Initial Architecture Repository</li>
        <li>Architecture Governance Framework</li>
        <li>Request for Architecture Work (the trigger that starts Phase A)</li>
      </ul>
      <h3>Who and what to remember</h3>
      <ul>
        <li><strong>Sponsor:</strong> a senior executive who secures resources and support. Appointing one is a key Preliminary task.</li>
        <li><strong>Architecture Principles</strong> are general rules that guide and constrain architecture decisions. They are informed by business principles. Each has a <em>name, statement, rationale and implications</em>.</li>
        <li><strong>Architecture Board:</strong> the governance body that typically approves the principles and resolves architecture issues.</li>
      </ul>
      <div class="card"><strong>Exam trap:</strong> Architecture Principles are set here in the Preliminary Phase, though they are refined in Phase A. Don't confuse a principle (a general rule) with a requirement (a specific, testable need).</div>
    `,
  },
  {
    id: "adm-overview",
    title: "3. The ADM cycle and how it iterates",
    minutes: 12,
    html: `
      <p>The ADM is a repeatable method for developing organisation-specific architecture. It is run as a <strong>continuous, iterative cycle</strong>. It is not a fixed waterfall, and the phases can be adapted to the enterprise.</p>
      ${D.adm}
      <h3>Phase summary (inputs are the outputs of the phase before)</h3>
      <div class="table-wrap"><table>
        <tr><th>Phase</th><th>Purpose</th><th>Key outputs to remember</th></tr>
        <tr><td>Preliminary</td><td>Prepare the capability</td><td>Tailored framework, Organisational Model, Initial Repository, Governance Framework, Request for Architecture Work</td></tr>
        <tr><td>A: Architecture Vision</td><td>Set scope, stakeholders, vision</td><td><strong>Statement of Architecture Work (approved)</strong>, Architecture Vision, Architecture Principles, draft ADD</td></tr>
        <tr><td>B: Business</td><td>Baseline and target business architecture; gap analysis</td><td>Business roadmap components, updated ADD</td></tr>
        <tr><td>C: Information Systems</td><td>Data and Application architecture</td><td>Data and application roadmap components, updated ADD</td></tr>
        <tr><td>D: Technology</td><td>Technology architecture</td><td>Technology roadmap components, updated ADD</td></tr>
        <tr><td>E: Opportunities &amp; Solutions</td><td>Consolidate gaps, pick delivery vehicles</td><td><strong>Architecture Roadmap</strong>, draft Implementation and Migration Plan, Transition Architectures</td></tr>
        <tr><td>F: Migration Planning</td><td>Prioritise and finalise the plan</td><td><strong>Implementation and Migration Plan (finalised)</strong>, Implementation Governance Model</td></tr>
        <tr><td>G: Implementation Governance</td><td>Oversee delivery against the target</td><td><strong>Architecture Contract (signed)</strong>, Compliance Assessments, Change Requests</td></tr>
        <tr><td>H: Architecture Change Management</td><td>Manage change after deployment</td><td>Architecture updates, new Request for Architecture Work for major change</td></tr>
      </table></div>
      <h3>Iteration rules</h3>
      <ul>
        <li>Phases can be run in a different order, skipped or combined, provided the TOGAF guidance is followed. Tailoring is expected.</li>
        <li>Phase outputs feed back into the cycle. Requirements Management is the mechanism that carries changes between phases.</li>
        <li>Phases B, C and D each follow the same cycle: baseline, target, gap analysis, roadmap components, impact resolution, stakeholder review and finalisation.</li>
      </ul>
      <div class="card"><strong>Exam focus:</strong> learn the outputs by name. Most questions ask "which phase produces X?" or "what is the next input to phase Y?"</div>
    `,
  },
  {
    id: "phase-a",
    title: "4. Phase A: Architecture Vision",
    minutes: 14,
    html: `
      <p>Phase A establishes the architecture project. It defines scope, identifies stakeholders and their concerns, and gets formal approval to proceed.</p>
      <h3>What Phase A does</h3>
      <ol>
        <li>Establish the architecture project and confirm sponsorship.</li>
        <li>Identify stakeholders and the business requirements that matter to them.</li>
        <li>Evaluate the capabilities needed and assess readiness.</li>
        <li>Define the scope, constraints and assumptions.</li>
        <li>Develop the Architecture Vision and get it approved.</li>
      </ol>
      <h3>The two key deliverables</h3>
      <table>
        <tr><th>Deliverable</th><th>What it contains</th></tr>
        <tr><td><strong>Statement of Architecture Work (SoAW)</strong></td><td>Scope, approach, deliverables, schedule, governance and the sign-off the project needs. It is a formal agreement and needs approval before work proceeds.</td></tr>
        <tr><td><strong>Architecture Vision</strong></td><td>A high-level, business-focused picture of the target. It includes value propositions, KPIs, transformation risks and mitigations.</td></tr>
      </table>
      <h3>Stakeholder map matrix</h3>
      <p>Phase A uses a stakeholder map to decide how much effort each stakeholder needs. Stakeholders are plotted by <strong>power</strong> (influence over the outcome) and <strong>interest</strong> (how much they care).</p>
      ${D.matrix}
      <table>
        <tr><th>Quadrant</th><th>Approach</th></tr>
        <tr><td>High power, high interest</td><td>Manage closely</td></tr>
        <tr><td>High power, low interest</td><td>Keep satisfied</td></tr>
        <tr><td>Low power, high interest</td><td>Keep informed</td></tr>
        <tr><td>Low power, low interest</td><td>Monitor</td></tr>
      </table>
      <div class="card"><strong>Exam focus:</strong> SoAW = the project's agreement and scope. Architecture Vision = the target picture. The SoAW is approved before the work begins.</div>
    `,
  },
  {
    id: "phases-bcd",
    title: "5. Phases B, C and D: baseline, target and gaps",
    minutes: 16,
    html: `
      <p>Phases B, C and D develop the four architecture domains (BDAT). Each one follows the same pattern, so learn it once.</p>
      ${D.bdat}
      <h3>The shared pattern</h3>
      <ol>
        <li><strong>Baseline:</strong> describe the current architecture for the domain.</li>
        <li><strong>Target:</strong> describe the required future architecture.</li>
        <li><strong>Gap analysis:</strong> compare baseline and target to find what is missing, changed or redundant.</li>
        <li><strong>Roadmap components:</strong> identify the changes needed to close each gap.</li>
        <li><strong>Impact analysis and resolution:</strong> check the impact on other domains and on requirements.</li>
        <li><strong>Stakeholder review and finalisation:</strong> confirm with stakeholders, then update the Architecture Definition Document (ADD).</li>
      </ol>
      ${D.gap}
      <h3>Phase-specific points</h3>
      <ul>
        <li><strong>Phase B (Business):</strong> capabilities, processes, organisation, business goals and functions.</li>
        <li><strong>Phase C (Information Systems):</strong> covers both Data and Application architecture. They can be developed sequentially or concurrently.</li>
        <li><strong>Phase D (Technology):</strong> the platforms and infrastructure that deliver the business, data and application building blocks.</li>
        <li><strong>Architecture Definition Document (ADD):</strong> the main architecture deliverable. It is created or updated in Phases B, C and D.</li>
      </ul>
      <div class="card"><strong>Exam focus:</strong> B, C and D share the same steps. If a question asks about the process for one of them, it is the same as the others.</div>
    `,
  },
  {
    id: "phases-ef",
    title: "6. Phases E and F: opportunities, roadmap and migration",
    minutes: 14,
    html: `
      <p>Phases E and F turn the gaps from Phases B to D into a practical, prioritised plan.</p>
      <h3>Phase E: Opportunities and Solutions</h3>
      <ul>
        <li>Consolidates the gaps identified in Phases B, C and D.</li>
        <li>Reconciles requirements and interoperability needs, and validates dependencies between work.</li>
        <li>Identifies <strong>delivery vehicles</strong>: projects, programmes or portfolios that will deliver the change.</li>
        <li>Groups changes into <strong>work packages</strong> and identifies <strong>Transition Architectures</strong> where the change is delivered in steps.</li>
        <li>Chooses the implementation approach: build, buy, reuse or outsource.</li>
        <li><strong>Outputs:</strong> Architecture Roadmap, draft Implementation and Migration Plan, consolidated gaps, solutions and dependencies.</li>
      </ul>
      <h3>Phase F: Migration Planning</h3>
      <ul>
        <li>Prioritises work packages by <strong>business value, cost, risk and dependencies</strong> (a cost/benefit and risk assessment).</li>
        <li>Estimates the resources and timing for each package.</li>
        <li>Finalises the Implementation and Migration Plan, which is the agreed sequence of delivery.</li>
        <li><strong>Outputs:</strong> finalised Implementation and Migration Plan, updated ADD, updated roadmap, lessons learned, and an Implementation Governance Model.</li>
      </ul>
      <div class="card"><strong>Exam focus:</strong> E decides <em>what</em> to deliver and <em>how</em>. F decides <em>in what order</em> and <em>at what cost and risk</em>. Transition Architectures belong to E.</div>
    `,
  },
  {
    id: "phases-gh",
    title: "7. Phases G and H: governance and change",
    minutes: 14,
    html: `
      <p>Phases G and H keep the implementation true to the architecture, then manage the architecture as it evolves.</p>
      <h3>Phase G: Implementation Governance</h3>
      <ul>
        <li>Provides architectural oversight of the implementation projects.</li>
        <li>Confirms priorities, resources and the implementation approach with the projects.</li>
        <li>Uses a <strong>signed Architecture Contract</strong>. This is a formal agreement between sponsors and implementers that the solution will conform to the architecture.</li>
        <li>Runs <strong>compliance assessments</strong> at key points and raises <strong>Change Requests</strong> when a deviation needs a decision.</li>
        <li>Closes the implementation with a post-implementation review.</li>
      </ul>
      <h3>Phase H: Architecture Change Management</h3>
      <ul>
        <li>Establishes the procedures for managing change to the architecture after deployment.</li>
        <li>Change requests come from <strong>technology changes, business changes or lessons learned</strong>.</li>
        <li>Classifies changes: <strong>maintenance</strong> changes update the existing architecture; <strong>major</strong> changes start a new ADM cycle.</li>
        <li>Outputs include architecture updates, changes to the framework or principles, a new Request for Architecture Work for major change, and updated SoAW, contract and compliance assessments.</li>
      </ul>
      ${D.cycleFlow}
      <div class="card"><strong>Exam focus:</strong> the Architecture Contract is signed in <strong>Phase G</strong>. Major change in Phase H loops back into the ADM via a Request for Architecture Work.</div>
    `,
  },
  {
    id: "reqmgmt",
    title: "8. Requirements Management",
    minutes: 8,
    html: `
      <p>Requirements Management is <strong>not a phase</strong>. It sits at the centre of the ADM and runs continuously through every phase.</p>
      <h3>What it does</h3>
      <ul>
        <li>Identifies, stores, baselines and prioritises architecture requirements.</li>
        <li>Feeds requirements <em>into</em> each phase and captures new or changed requirements <em>from</em> each phase.</li>
        <li>Records changes in the <strong>Requirements Specification</strong>.</li>
      </ul>
      <h3>Requirements Impact Statement</h3>
      <p>When a requirement changes, a <strong>Requirements Impact Statement</strong> assesses the effect on the current phase and on earlier phases. This can mean revisiting a gap analysis or the roadmap.</p>
      <div class="card"><strong>Exam focus:</strong> Requirements Management is a <em>process</em> at the centre of the ADM, not a phase. Questions often try to trick you into calling it a phase.</div>
    `,
  },
  {
    id: "acf",
    title: "9. Architecture Content Framework",
    minutes: 14,
    html: `
      <p>The Architecture Content Framework defines the <strong>types of work products</strong> produced when doing architecture. It is central to Fundamental Content.</p>
      <h3>The three content types</h3>
      <table>
        <tr><th>Type</th><th>What it is</th><th>Example</th></tr>
        <tr><td><strong>Deliverable</strong></td><td>A formal, contractually agreed work product that the architect delivers to a stakeholder and that is signed off</td><td>Statement of Architecture Work, Architecture Definition Document, Architecture Contract</td></tr>
        <tr><td><strong>Artifact</strong></td><td>An architectural work product that describes an aspect of the architecture. Used to build views</td><td>Catalog, matrix, diagram</td></tr>
        <tr><td><strong>Building block</strong></td><td>A component that supports a business need and can be reused. See Lesson 10</td><td>ABB, SBB</td></tr>
      </table>
      <h3>Deliverables have categories</h3>
      <p>The Standard classifies deliverables as <strong>contractual</strong> (formal agreements), <strong>normative</strong> (the authoritative specification of the architecture) or <strong>informative</strong> (background or supporting information). The Standard describes about 20 deliverables; check each one's category in its table.</p>
      <h3>Artifacts and views</h3>
      <ul>
        <li><strong>Catalog:</strong> a list of architecture elements, for example a list of applications or organisational units.</li>
        <li><strong>Matrix:</strong> a relationship between two sets of elements, for example applications against business functions.</li>
        <li><strong>Diagram:</strong> a visual representation, for example a process flow or a deployment diagram.</li>
        <li><strong>Viewpoint:</strong> defines the conventions for building a type of view.</li>
        <li><strong>View:</strong> an instance built from a viewpoint, addressing specific stakeholder concerns.</li>
      </ul>
      <h3>The enterprise metamodel</h3>
      <p>The Content Metamodel defines the core entities (for example, Organisation, Business Function, Process, Application, Data Entity, Technology Component) and how they relate. It gives everyone a common vocabulary.</p>
      <div class="card"><strong>Exam focus:</strong> "Is it contractual, a work product or a reusable component?" is a common question. Deliverables are signed-off documents, artifacts are the things inside them, and building blocks are reusable parts.</div>
    `,
  },
  {
    id: "concepts",
    title: "10. Building blocks, levels, principles, stakeholders",
    minutes: 16,
    html: `
      <h3>BDAT domains</h3>
      <p>The four architecture domains are <strong>Business, Data, Application and Technology</strong>. Phases B, C and D cover them. Phase C covers two of them.</p>
      ${D.bdat}
      <h3>Architecture levels</h3>
      <p>TOGAF 10 describes architecture at three levels, which are nested:</p>
      <ul>
        <li><strong>Strategic:</strong> enterprise-wide direction and the overall target.</li>
        <li><strong>Segment:</strong> a major part of the enterprise, such as a business unit or domain.</li>
        <li><strong>Capability:</strong> a specific capability or solution area.</li>
      </ul>
      ${D.levels}
      <h3>Building blocks</h3>
      <ul>
        <li><strong>Architecture Building Blocks (ABBs):</strong> conceptual. They specify <em>what</em> the capability must do, with its requirements and interfaces.</li>
        <li><strong>Solution Building Blocks (SBBs):</strong> concrete products or vendors that implement the ABBs. Selected during Phase E and implemented later.</li>
      </ul>
      ${D.abb}
      <h3>Architecture principles</h3>
      <p>Each principle has a <strong>name, statement, rationale and implications</strong>. Principles are general rules that guide decisions. A <em>requirement</em> is a specific need that can be tested. Principles are set in the Preliminary Phase and refined in Phase A.</p>
      <h3>Stakeholders, concerns, views and viewpoints</h3>
      <ul>
        <li>Stakeholders have <strong>concerns</strong>. Architecture is about addressing them.</li>
        <li>A <strong>view</strong> addresses the concerns of particular stakeholders.</li>
        <li>A <strong>viewpoint</strong> defines the conventions for building that type of view.</li>
      </ul>
      ${D.stakeholder}
      <div class="card"><strong>Exam focus:</strong> ABB = what, SBB = which product. Viewpoint = the rules, View = the result. Principle = a rule, requirement = a testable need.</div>
    `,
  },
  {
    id: "repo-continuum",
    title: "11. Architecture Repository and Enterprise Continuum",
    minutes: 14,
    html: `
      <h3>Architecture Repository</h3>
      <p>The Repository stores architecture assets at all levels. It has four parts:</p>
      ${D.repo}
      <ul>
        <li><strong>Architecture Landscape:</strong> the current (baseline), planned and retired architectures. It is presented at <strong>strategic, segment and capability</strong> levels.</li>
        <li><strong>Standards Information Base:</strong> the standards the organisation must or should follow.</li>
        <li><strong>Reference Library:</strong> guidance, templates, patterns and checklists to reuse.</li>
        <li><strong>Governance Log:</strong> a record of governance decisions and compliance activity.</li>
      </ul>
      <h3>Enterprise Continuum</h3>
      <p>The Continuum classifies architecture and solution assets from generic to organisation-specific. It has two parts:</p>
      <ul>
        <li><strong>Architecture Continuum:</strong> the architecture assets (patterns, models, building blocks).</li>
        <li><strong>Solutions Continuum:</strong> the implementations (products, services, solutions).</li>
      </ul>
      <p>Both move through four stages, from most generic to most specific: <strong>Foundation, Common Systems, Industry, Organisation-specific</strong>.</p>
      ${D.continuum}
      <div class="card"><strong>Exam focus:</strong> the Repository <em>stores</em>. The Continuum <em>classifies</em>. The Landscape is shown at three levels, which matches the architecture levels.</div>
    `,
  },
  {
    id: "capability-governance",
    title: "12. Architecture Capability and Governance",
    minutes: 10,
    html: `
      <p>The Architecture Capability Framework describes what the organisation needs in order to run architecture well: governance structures, roles and responsibilities, skills, processes and tools.</p>
      <h3>Key governance elements</h3>
      <ul>
        <li><strong>Architecture Board:</strong> the governance body that approves architecture decisions, principles and the architecture contract, and resolves issues. It has a sponsor-backed mandate.</li>
        <li><strong>Architecture Governance Framework:</strong> the processes, roles and procedures for governance. Set up in the Preliminary Phase.</li>
        <li><strong>Architecture Compliance:</strong> checks that solutions conform to the architecture. Done through compliance assessments in Phase G.</li>
        <li><strong>Architecture Contract:</strong> the signed agreement that the solution will conform. Created in Phase G.</li>
      </ul>
      <h3>Other capability elements</h3>
      <ul>
        <li><strong>Architecture skills:</strong> the competencies the architecture team needs.</li>
        <li><strong>Maturity models:</strong> used to set and track the desired capability in the Preliminary Phase.</li>
      </ul>
      <div class="card"><strong>Exam focus:</strong> the Board approves; compliance assessments check; the contract is signed. Don't mix up who does which.</div>
    `,
  },
  {
    id: "exam",
    title: "13. Exam format and strategy",
    minutes: 8,
    html: `
      <h3>Level 1 (Foundation)</h3>
      <table>
        <tr><th>Item</th><th>Detail</th></tr>
        <tr><td>Questions</td><td>40 multiple-choice</td></tr>
        <tr><td>Time</td><td>60 minutes</td></tr>
        <tr><td>Pass mark</td><td>60% (24 correct out of 40)</td></tr>
        <tr><td>Scoring</td><td>1 point per correct answer</td></tr>
      </table>
      <h3>Level 2 (Certified)</h3>
      <table>
        <tr><th>Item</th><th>Detail</th></tr>
        <tr><td>Questions</td><td>8 scenario-based questions</td></tr>
        <tr><td>Time</td><td>90 minutes</td></tr>
        <tr><td>Open book</td><td>Yes. Use the TOGAF Standard</td></tr>
        <tr><td>Pass mark</td><td>60% (24 of 40 points)</td></tr>
        <tr><td>Scoring</td><td>Gradient: best answer 5, second-best 3, third-best 1, distractor 0</td></tr>
      </table>
      <p class="meta">Source: The Open Group exam summaries (certification.opengroup.org). Check the current details before booking, as these can change.</p>
      <h3>How to study for each level</h3>
      <ul>
        <li><strong>Level 1:</strong> learn the phases, their outputs and the key terms by name. Most questions are recall with one correct answer.</li>
        <li><strong>Level 2:</strong> learn where things are in the Standard. Scenario questions have several plausible answers, and the gradient scoring rewards choosing the <em>best</em> one.</li>
        <li><strong>Both:</strong> do timed practice, and review every wrong answer until you can explain why the right one is right.</li>
      </ul>
    `,
  },
];

/* Quiz items. `lesson` links to a lesson id; `a` is the index of the correct option. */
window.QUESTIONS = [
  // Lesson 1
  { lesson: "intro", q: "What are the two parts of the TOGAF 10 Standard?",
    options: ["Level 1 and Level 2", "Fundamental Content and Series Guides", "ADM and Repository", "Foundation and Industry"],
    a: 1, explain: "TOGAF 10 separates Fundamental Content (core material) from topic-specific Series Guides." },
  { lesson: "intro", q: "Which of these is a component of TOGAF rather than a product or specific architecture?",
    options: ["The Architecture Development Method", "A particular vendor's platform", "An enterprise's target architecture", "A project plan"],
    a: 0, explain: "TOGAF is a method and set of resources. The ADM is one of its core components." },

  // Lesson 2
  { lesson: "prelim", q: "Which of the following is a main objective of the Preliminary Phase?",
    options: ["Produce the Architecture Vision", "Establish the Architecture Capability", "Approve the implementation plan", "Decommission legacy systems"],
    a: 1, explain: "The Preliminary Phase has two objectives: determine the desired capability, and establish it." },
  { lesson: "prelim", q: "Who is appointed in the Preliminary Phase to secure resources and support for architecture work?",
    options: ["The enterprise architect", "The sponsor", "The solution vendor", "The developers"],
    a: 1, explain: "A sponsor, a senior executive, secures resources and support." },
  { lesson: "prelim", q: "Which output belongs to the Preliminary Phase?",
    options: ["Statement of Architecture Work", "Architecture Vision", "Tailored Architecture Framework", "Architecture Contract"],
    a: 2, explain: "The Tailored Architecture Framework is a Preliminary output. The others come from Phase A or Phase G." },
  { lesson: "prelim", q: "Architecture Principles are informed by which input?",
    options: ["Technology standards only", "Business principles", "Vendor roadmaps", "Project plans"],
    a: 1, explain: "Architecture Principles are informed by business principles and act as constraints on architecture work." },

  // Lesson 3
  { lesson: "adm-overview", q: "How should the ADM phases be treated?",
    options: ["Always run in a fixed waterfall order", "Iterative, and adapted to the enterprise", "Only Phases A and H are required", "Phases must never be skipped"],
    a: 1, explain: "The ADM is iterative and recommended to be adapted to the enterprise. It is not a rigid waterfall." },
  { lesson: "adm-overview", q: "Where does Requirements Management sit in the ADM?",
    options: ["After Phase H only", "In the Preliminary Phase only", "At the centre, feeding every phase", "Inside Phase A only"],
    a: 2, explain: "Requirements Management is at the centre of the ADM and runs throughout all phases." },

  // Lesson 4
  { lesson: "phase-a", q: "Which deliverable defines the scope, approach, schedule and governance of the architecture project, and must be approved?",
    options: ["Architecture Vision", "Statement of Architecture Work", "Architecture Definition Document", "Architecture Roadmap"],
    a: 1, explain: "The Statement of Architecture Work is the project's agreed scope and approach, and it needs approval." },
  { lesson: "phase-a", q: "A stakeholder map matrix plots stakeholders by which two dimensions?",
    options: ["Cost and risk", "Power and interest", "Time and quality", "Maturity and scope"],
    a: 1, explain: "Stakeholders are plotted by power (influence) and interest (how much they care)." },
  { lesson: "phase-a", q: "A stakeholder with high power and high interest should be approached by which strategy?",
    options: ["Monitor", "Keep informed", "Manage closely", "Ignore"],
    a: 2, explain: "High power and high interest means 'manage closely'." },
  { lesson: "phase-a", q: "Which deliverable provides a high-level, business-focused picture of the target, including value propositions and KPIs?",
    options: ["Architecture Vision", "Architecture Contract", "Gap analysis", "Compliance assessment"],
    a: 0, explain: "The Architecture Vision is the high-level target picture, with value propositions, KPIs and risks." },

  // Lesson 5
  { lesson: "phases-bcd", q: "Which four architecture domains make up BDAT?",
    options: ["Business, Data, Application, Technology", "Basic, Design, Analysis, Test", "Build, Deploy, Address, Track", "Business, Development, Architecture, Team"],
    a: 0, explain: "BDAT stands for Business, Data, Application and Technology." },
  { lesson: "phases-bcd", q: "Phase C covers which two architecture domains?",
    options: ["Business and Technology", "Data and Application", "Application and Technology", "Business and Data"],
    a: 1, explain: "Phase C (Information Systems) covers Data and Application architecture." },
  { lesson: "phases-bcd", q: "Which deliverable is created or updated in each of Phases B, C and D?",
    options: ["Architecture Definition Document", "Statement of Architecture Work", "Architecture Contract", "Governance Log"],
    a: 0, explain: "The Architecture Definition Document is updated in Phases B, C and D." },
  { lesson: "phases-bcd", q: "What does a gap analysis compare?",
    options: ["Stakeholders and concerns", "Baseline and target architectures", "Principles and requirements", "Standards and guidelines"],
    a: 1, explain: "Gap analysis compares the baseline and target to find what is missing, changed or redundant." },

  // Lesson 6
  { lesson: "phases-ef", q: "Which phase consolidates the gaps from Phases B to D and groups changes into work packages?",
    options: ["Phase B", "Phase D", "Phase E", "Phase H"],
    a: 2, explain: "Phase E consolidates gaps and groups them into work packages." },
  { lesson: "phases-ef", q: "On what basis does Phase F prioritise work packages?",
    options: ["Alphabetical order", "Business value, cost and risk", "Vendor preference", "Team size"],
    a: 1, explain: "Phase F prioritises by business value, cost, risk and dependencies." },
  { lesson: "phases-ef", q: "Transition Architectures are identified in which phase?",
    options: ["Phase A", "Phase E", "Phase G", "Phase H"],
    a: 1, explain: "Phase E identifies Transition Architectures where change is delivered in steps." },

  // Lesson 7
  { lesson: "phases-gh", q: "Which deliverable is signed in Phase G as a formal agreement that the solution will conform to the architecture?",
    options: ["Architecture Contract", "Architecture Vision", "Architecture Roadmap", "Principles catalog"],
    a: 0, explain: "The Architecture Contract is signed in Phase G." },
  { lesson: "phases-gh", q: "A major change to the architecture identified in Phase H should:",
    options: ["Be handled as an informal update", "Start a new ADM cycle through a Request for Architecture Work", "Be deleted", "Skip governance"],
    a: 1, explain: "Major changes start a new ADM cycle. Maintenance changes simply update the architecture." },
  { lesson: "phases-gh", q: "Which of these is a valid source of a change request in Phase H?",
    options: ["Technology changes", "Business changes", "Lessons learned", "All of the above"],
    a: 3, explain: "Change requests can come from technology changes, business changes or lessons learned." },

  // Lesson 8
  { lesson: "reqmgmt", q: "What is a Requirements Impact Statement used for?",
    options: ["Approving the budget", "Assessing the effect of a changed requirement on current and earlier phases", "Selecting vendors", "Setting architecture principles"],
    a: 1, explain: "It assesses how a changed requirement affects the current phase and earlier phases." },
  { lesson: "reqmgmt", q: "How is Requirements Management best described in the ADM?",
    options: ["A phase that runs after Phase H", "A continuous process at the centre of the ADM", "Only part of Phase A", "A separate tool"],
    a: 1, explain: "Requirements Management is a continuous process, not a phase." },

  // Lesson 9
  { lesson: "acf", q: "Which content type is a formal, contractually agreed work product?",
    options: ["Artifact", "Building block", "Deliverable", "View"],
    a: 2, explain: "Deliverables are formal, contractually agreed work products." },
  { lesson: "acf", q: "What is an artifact in TOGAF?",
    options: ["A formal agreement", "An architectural work product describing an aspect of the architecture", "A reusable product", "A stakeholder"],
    a: 1, explain: "Artifacts are architectural work products, such as catalogs, matrices and diagrams." },
  { lesson: "acf", q: "Which of these is a type of artifact?",
    options: ["Catalog", "Contract", "Stakeholder", "Principle"],
    a: 0, explain: "Catalogs, matrices and diagrams are artifacts. A contract is a deliverable." },
  { lesson: "acf", q: "A list of applications and the organisational units that use them is best described as:",
    options: ["A catalog", "A matrix", "A diagram", "A principle"],
    a: 0, explain: "A list of elements is a catalog. A matrix would show the relationship between two sets." },

  // Lesson 10
  { lesson: "concepts", q: "What is the difference between an ABB and an SBB?",
    options: ["ABBs are products; SBBs are concepts", "ABBs are conceptual; SBBs are concrete implementations", "ABBs are for Phase A only; SBBs for Phase H", "There is no difference"],
    a: 1, explain: "ABBs specify what is needed. SBBs are the products or vendors that implement them." },
  { lesson: "concepts", q: "Which three parts make up an architecture principle?",
    options: ["Statement, rationale, implications", "Goal, metric, owner", "Input, process, output", "Name, date, version"],
    a: 0, explain: "A principle has a statement, a rationale and implications (name is also recorded)." },
  { lesson: "concepts", q: "What is a viewpoint?",
    options: ["A specific diagram for one stakeholder", "The conventions for constructing a type of view", "A stakeholder's job title", "A list of risks"],
    a: 1, explain: "A viewpoint defines the conventions. A view is an instance that addresses specific concerns." },
  { lesson: "concepts", q: "Which architecture level is enterprise-wide direction?",
    options: ["Capability", "Segment", "Strategic", "Operational"],
    a: 2, explain: "The three levels are Strategic, Segment and Capability." },
  { lesson: "concepts", q: "What is the difference between a principle and a requirement?",
    options: ["They are the same", "A principle is a general rule; a requirement is a specific, testable need", "A requirement is a general rule; a principle is a specific need", "Principles are only for Phase G"],
    a: 1, explain: "Principles guide decisions in general. Requirements are specific and testable." },

  // Lesson 11
  { lesson: "repo-continuum", q: "At which levels is the Architecture Landscape presented?",
    options: ["Strategic only", "Capability only", "Segment and Capability only", "Strategic, Segment and Capability"],
    a: 3, explain: "The Landscape is presented at strategic, segment and capability levels." },
  { lesson: "repo-continuum", q: "Which Repository part stores standards the organisation must or should follow?",
    options: ["Architecture Landscape", "Standards Information Base", "Reference Library", "Governance Log"],
    a: 1, explain: "The Standards Information Base holds the standards." },
  { lesson: "repo-continuum", q: "What are the four stages of the Enterprise Continuum, from generic to specific?",
    options: ["Foundation, Common Systems, Industry, Organisation-specific", "Plan, Build, Run, Retire", "Strategic, Segment, Capability, Solution", "Bronze, Silver, Gold, Platinum"],
    a: 0, explain: "Both continuums move through these four stages." },
  { lesson: "repo-continuum", q: "Which part of the Enterprise Continuum describes implementations rather than architecture assets?",
    options: ["Architecture Continuum", "Solutions Continuum", "Governance Continuum", "Reference Continuum"],
    a: 1, explain: "The Solutions Continuum describes implementations; the Architecture Continuum describes assets." },

  // Lesson 12
  { lesson: "capability-governance", q: "Which body approves architecture decisions and resolves architecture issues?",
    options: ["Architecture Board", "Project manager", "Vendor", "Service desk"],
    a: 0, explain: "The Architecture Board is the governance body for architecture decisions." },
  { lesson: "capability-governance", q: "Where are compliance assessments carried out?",
    options: ["Phase A", "Phase G", "Phase D", "Preliminary Phase"],
    a: 1, explain: "Compliance assessments are part of Implementation Governance in Phase G." },

  // Lesson 13
  { lesson: "exam", q: "How many correct answers are needed to pass Level 1 (40 questions, 60% pass mark)?",
    options: ["20", "22", "24", "26"],
    a: 2, explain: "60% of 40 is 24." },
  { lesson: "exam", q: "In Level 2 gradient scoring, the second-best answer scores how many points?",
    options: ["5", "3", "1", "0"],
    a: 1, explain: "Best = 5, second-best = 3, third-best = 1, distractor = 0." },
  { lesson: "exam", q: "How many scenario questions does Level 2 (Part 2) contain?",
    options: ["8", "20", "40", "48"],
    a: 0, explain: "Part 2 has 8 scenario questions in 90 minutes. The combined exam has 48 in total." },
];
