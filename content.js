/* Study content for the TOGAF 10 guide.
   Lessons are plain HTML strings written by hand; quizzes are separate.
   Edit freely. Exam format details should always be checked on opengroup.org. */

window.LESSONS = [
  {
    id: "intro",
    title: "1. What TOGAF is",
    minutes: 8,
    html: `
      <p>TOGAF (The Open Group Architecture Framework) is a method for designing, planning, implementing and governing enterprise architecture.</p>
      <h3>The main parts</h3>
      <ul>
        <li><strong>Architecture Development Method (ADM):</strong> the step-by-step cycle at the centre of TOGAF.</li>
        <li><strong>Enterprise Continuum:</strong> a way to classify architecture assets from generic (Foundation) to organisation-specific.</li>
        <li><strong>Architecture Content Framework:</strong> the standard types of work products (deliverables, artifacts, building blocks).</li>
        <li><strong>Architecture Capability Framework:</strong> how to set up governance, roles, skills and processes for architecture.</li>
        <li><strong>Architecture Repository:</strong> where architecture assets are stored.</li>
      </ul>
      <h3>TOGAF 10 structure</h3>
      <p>TOGAF 10 split the Standard into <strong>Fundamental Content</strong> (the core material you must know for the exam) and <strong>Series Guides</strong> (topic-specific supplements).</p>
      <div class="card"><strong>Exam tip:</strong> Fundamental Content is the core of both exam levels. Start there.</div>
    `,
  },
  {
    id: "adm",
    title: "2. The ADM cycle",
    minutes: 10,
    html: `
      <p>The ADM has a <strong>Preliminary Phase</strong>, then eight phases (A to H). <strong>Requirements Management</strong> sits at the centre, constantly feeding and receiving input.</p>
      <figure class="diagram">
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
        <figcaption>The ADM cycle. Phases A to H repeat, and Requirements Management at the centre feeds every phase. Dashed ring = the iteration loop.</figcaption>
      </figure>
      <div class="table-wrap"><table>
        <tr><th>Phase</th><th>Focus</th><th>Key outputs</th></tr>
        <tr><td>Preliminary</td><td>Establish the architecture capability</td><td>Principles, tailored framework, governance structure</td></tr>
        <tr><td>A: Architecture Vision</td><td>Scope, stakeholders, business case, high-level target</td><td>Statement of Architecture Work, Architecture Vision</td></tr>
        <tr><td>B: Business Architecture</td><td>Business processes, organisation, capabilities</td><td>Baseline and target Business Architecture, gap analysis</td></tr>
        <tr><td>C: Information Systems</td><td>Data and application architecture</td><td>Baseline and target Data and Application Architectures</td></tr>
        <tr><td>D: Technology Architecture</td><td>Infrastructure and platforms</td><td>Baseline and target Technology Architecture</td></tr>
        <tr><td>E: Opportunities &amp; Solutions</td><td>Identify projects and implementation approach</td><td>Implementation strategy, consolidated gaps, work packages</td></tr>
        <tr><td>F: Migration Planning</td><td>Prioritise work packages, build the roadmap</td><td>Implementation and migration plan</td></tr>
        <tr><td>G: Implementation Governance</td><td>Oversee implementation against the architecture</td><td>Architecture contract, compliance assessments</td></tr>
        <tr><td>H: Architecture Change Management</td><td>Handle changes to the architecture over time</td><td>Change requests, updated architecture</td></tr>
      </table></div>
      <div class="card"><strong>Exam focus:</strong> know which phase produces which output, and which phase each architecture domain belongs to.</div>
    `,
  },
  {
    id: "phases-abd",
    title: "3. Phases A to D in depth",
    minutes: 12,
    html: `
      <h3>Phase A: Architecture Vision</h3>
      <ul>
        <li>Defines scope, constraints, stakeholders and the business case.</li>
        <li>Produces the <strong>Statement of Architecture Work</strong> and the <strong>Architecture Vision</strong>.</li>
        <li>Identifies stakeholders and their concerns early.</li>
      </ul>
      <h3>Phase B: Business Architecture</h3>
      <ul>
        <li>Describes business capabilities, processes, organisation and goals.</li>
        <li>Creates baseline and target views, then a <strong>gap analysis</strong>.</li>
      </ul>
      <h3>Phase C: Information Systems Architecture</h3>
      <ul>
        <li>Covers both <strong>Data</strong> and <strong>Application</strong> architecture.</li>
        <li>Data architecture describes logical and physical data assets and their management.</li>
        <li>Application architecture describes the application systems and how they interact with business functions.</li>
      </ul>
      <h3>Phase D: Technology Architecture</h3>
      <ul>
        <li>Covers the software and hardware infrastructure that supports applications.</li>
        <li>Creates baseline and target technology views, then gap analysis.</li>
      </ul>
      <figure class="diagram">
        <svg viewBox="0 0 520 260" role="img" aria-label="Baseline and target architectures feed a gap analysis, which outputs missing, changed and redundant items">
          <defs><marker id="gap-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="dg-ah"/></marker></defs>
          <rect x="20" y="30" width="150" height="56" rx="10" class="dg-box"/>
          <text x="95" y="54" class="dg-t dg-c">Baseline</text>
          <text x="95" y="72" class="dg-s dg-c">As-is architecture</text>
          <rect x="350" y="30" width="150" height="56" rx="10" class="dg-box"/>
          <text x="425" y="54" class="dg-t dg-c">Target</text>
          <text x="425" y="72" class="dg-s dg-c">To-be architecture</text>
          <line x1="170" y1="58" x2="212" y2="120" class="dg-line" marker-end="url(#gap-ah)"/>
          <line x1="350" y1="58" x2="308" y2="120" class="dg-line" marker-end="url(#gap-ah)"/>
          <rect x="170" y="120" width="180" height="56" rx="10" class="dg-acc"/>
          <text x="260" y="144" class="dg-t dg-c">Gap analysis</text>
          <text x="260" y="162" class="dg-s dg-c">Compare the two</text>
          <line x1="260" y1="176" x2="260" y2="202" class="dg-line" marker-end="url(#gap-ah)"/>
          <rect x="100" y="204" width="320" height="46" rx="10" class="dg-box"/>
          <text x="260" y="223" class="dg-t dg-c">Missing · Changed · Redundant</text>
          <text x="260" y="242" class="dg-s dg-c">Feeds the work packages in Phase E</text>
        </svg>
        <figcaption>Gap analysis in Phases B to D. Compare the baseline with the target to see what must change.</figcaption>
      </figure>
      <div class="card"><strong>Remember:</strong> phases B, C and D each develop a baseline and a target architecture, then compare them.</div>
    `,
  },
  {
    id: "phases-efgh",
    title: "4. Phases E to H and Requirements Management",
    minutes: 12,
    html: `
      <figure class="diagram">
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
          <text x="70" y="110" class="dg-s dg-c">Work packages</text>
          <text x="70" y="126" class="dg-s dg-c">Gap consolidation</text>
          <text x="208" y="110" class="dg-s dg-c">Migration plan</text>
          <text x="208" y="126" class="dg-s dg-c">Prioritised roadmap</text>
          <text x="346" y="110" class="dg-s dg-c">Arch. contract</text>
          <text x="346" y="126" class="dg-s dg-c">Compliance checks</text>
          <text x="484" y="110" class="dg-s dg-c">Change requests</text>
          <text x="484" y="126" class="dg-s dg-c">Re-enter the cycle</text>
        </svg>
        <figcaption>Phases E to H in sequence, with the outputs of each phase underneath. Requirements Management runs alongside all of them.</figcaption>
      </figure>
      <h3>Phase E: Opportunities and Solutions</h3>
      <ul>
        <li>Consolidates gaps, identifies dependencies and groups them into <strong>work packages</strong>.</li>
        <li>Decides the implementation approach: build, buy, reuse or outsource.</li>
      </ul>
      <h3>Phase F: Migration Planning</h3>
      <ul>
        <li>Prioritises work packages using business value, cost and risk.</li>
        <li>Produces the <strong>Implementation and Migration Plan</strong>.</li>
      </ul>
      <h3>Phase G: Implementation Governance</h3>
      <ul>
        <li>Provides architectural oversight of implementation projects.</li>
        <li>Uses an <strong>Architecture Contract</strong> and compliance assessments.</li>
      </ul>
      <h3>Phase H: Architecture Change Management</h3>
      <ul>
        <li>Establishes procedures for managing change to the new architecture.</li>
        <li>Changes are classified (simplification, incremental or re-architecting) and can start a new ADM cycle.</li>
      </ul>
      <h3>Requirements Management</h3>
      <ul>
        <li>Runs continuously through every phase.</li>
        <li>Stores and prioritises requirements, and feeds changes in and out of each phase.</li>
      </ul>
    `,
  },
  {
    id: "concepts",
    title: "5. Core concepts",
    minutes: 12,
    html: `
      <h3>BDAT domains</h3>
      <p>The four architecture domains are <strong>Business, Data, Application and Technology</strong>.</p>
      <figure class="diagram">
        <svg viewBox="0 0 520 230" role="img" aria-label="Four architecture domains: Business, Data, Application, Technology, with the phase that develops each">
          <rect x="10" y="10" width="250" height="100" rx="12" class="dg-box"/>
          <text x="135" y="44" class="dg-t dg-c">Business</text>
          <text x="135" y="66" class="dg-s dg-c">Processes, capabilities, organisation</text>
          <text x="135" y="88" class="dg-s dg-c">Phase B</text>
          <rect x="260" y="10" width="250" height="100" rx="12" class="dg-box"/>
          <text x="385" y="44" class="dg-t dg-c">Data</text>
          <text x="385" y="66" class="dg-s dg-c">Information the enterprise needs</text>
          <text x="385" y="88" class="dg-s dg-c">Phase C</text>
          <rect x="10" y="120" width="250" height="100" rx="12" class="dg-box"/>
          <text x="135" y="154" class="dg-t dg-c">Application</text>
          <text x="135" y="176" class="dg-s dg-c">Systems that process the data</text>
          <text x="135" y="198" class="dg-s dg-c">Phase C</text>
          <rect x="260" y="120" width="250" height="100" rx="12" class="dg-box"/>
          <text x="385" y="154" class="dg-t dg-c">Technology</text>
          <text x="385" y="176" class="dg-s dg-c">Platforms and infrastructure</text>
          <text x="385" y="198" class="dg-s dg-c">Phase D</text>
        </svg>
        <figcaption>BDAT: the four architecture domains and the ADM phase that develops each. Data and Application are both covered in Phase C.</figcaption>
      </figure>
      <h3>Architecture levels</h3>
      <ul>
        <li><strong>Strategic:</strong> enterprise-wide direction.</li>
        <li><strong>Segment:</strong> a major part of the enterprise, such as a business unit.</li>
        <li><strong>Capability:</strong> a specific capability or solution area.</li>
      </ul>
      <figure class="diagram">
        <svg viewBox="0 0 520 230" role="img" aria-label="Strategic, Segment and Capability levels shown as nested boxes">
          <rect x="10" y="10" width="500" height="210" rx="14" class="dg-box"/>
          <text x="28" y="36" class="dg-t">Strategic</text>
          <text x="28" y="54" class="dg-s">Enterprise-wide direction</text>
          <rect x="60" y="70" width="400" height="140" rx="12" class="dg-acc"/>
          <text x="80" y="96" class="dg-t">Segment</text>
          <text x="80" y="114" class="dg-s">A major business unit or domain</text>
          <rect x="110" y="130" width="300" height="70" rx="10" class="dg-box"/>
          <text x="130" y="156" class="dg-t">Capability</text>
          <text x="130" y="176" class="dg-s">A specific capability or solution area</text>
        </svg>
        <figcaption>Architecture levels are nested. Each level sits inside the one above it, from broadest (Strategic) to narrowest (Capability).</figcaption>
      </figure>
      <h3>Building blocks</h3>
      <ul>
        <li><strong>Architecture Building Blocks (ABBs):</strong> conceptual. They specify <em>what</em> is needed.</li>
        <li><strong>Solution Building Blocks (SBBs):</strong> concrete products or vendors that implement the ABBs.</li>
      </ul>
      <figure class="diagram">
        <svg viewBox="0 0 520 230" role="img" aria-label="An Architecture Building Block is implemented by two Solution Building Blocks">
          <defs><marker id="abb-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="dg-ah"/></marker></defs>
          <rect x="130" y="10" width="260" height="60" rx="10" class="dg-acc"/>
          <text x="260" y="36" class="dg-t dg-c">Architecture Building Block</text>
          <text x="260" y="56" class="dg-s dg-c">e.g. Identity and access management</text>
          <line x1="200" y1="70" x2="125" y2="138" class="dg-line" marker-end="url(#abb-ah)"/>
          <line x1="320" y1="70" x2="395" y2="138" class="dg-line" marker-end="url(#abb-ah)"/>
          <text x="260" y="104" class="dg-s dg-c">implemented by</text>
          <rect x="10" y="140" width="230" height="60" rx="10" class="dg-box"/>
          <text x="125" y="166" class="dg-t dg-c">Solution Building Block</text>
          <text x="125" y="186" class="dg-s dg-c">Product A (Vendor X)</text>
          <rect x="280" y="140" width="230" height="60" rx="10" class="dg-box"/>
          <text x="395" y="166" class="dg-t dg-c">Solution Building Block</text>
          <text x="395" y="186" class="dg-s dg-c">Product B (Vendor Y)</text>
          <text x="260" y="224" class="dg-s dg-c">ABBs say what is needed. SBBs are the products that deliver it.</text>
        </svg>
        <figcaption>ABB vs SBB. The ABB is conceptual; the SBBs are concrete products or vendors. One ABB can have several SBBs.</figcaption>
      </figure>
      <h3>Architecture principles</h3>
      <p>Each principle has a <strong>statement</strong>, a <strong>rationale</strong> and <strong>implications</strong>. A principle is a general rule guiding decisions. A requirement is a specific, testable need. Don't confuse them.</p>
      <h3>Stakeholders, concerns, views and viewpoints</h3>
      <ul>
        <li>Stakeholders have <strong>concerns</strong>.</li>
        <li>A <strong>viewpoint</strong> defines the conventions for a type of view.</li>
        <li>A <strong>view</strong> is what addresses the concerns of particular stakeholders.</li>
      </ul>
      <figure class="diagram">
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
      </figure>
      <h3>Gap analysis</h3>
      <p>Compare the baseline and target architectures to find gaps that are missing, changed or redundant.</p>
    `,
  },
  {
    id: "repo-continuum",
    title: "6. Repository, Continuum and Capability",
    minutes: 10,
    html: `
      <h3>Architecture Repository</h3>
      <ul>
        <li><strong>Architecture Landscape:</strong> the current and planned architectures at different levels of detail.</li>
        <li><strong>Standards Information Base:</strong> the standards the organisation must or should follow.</li>
        <li><strong>Reference Library:</strong> guidance, templates and patterns to reuse.</li>
        <li><strong>Governance Log:</strong> records of governance decisions and compliance.</li>
      </ul>
      <figure class="diagram">
        <svg viewBox="0 0 520 225" role="img" aria-label="Architecture Repository containing Architecture Landscape, Standards Information Base, Reference Library and Governance Log">
          <rect x="10" y="10" width="500" height="205" rx="14" class="dg-box"/>
          <text x="28" y="34" class="dg-t">Architecture Repository</text>
          <rect x="30" y="50" width="220" height="70" rx="10" class="dg-acc"/>
          <text x="140" y="78" class="dg-t dg-c">Architecture Landscape</text>
          <text x="140" y="100" class="dg-s dg-c">Current and planned architectures</text>
          <rect x="270" y="50" width="220" height="70" rx="10" class="dg-acc"/>
          <text x="380" y="78" class="dg-t dg-c">Standards Information Base</text>
          <text x="380" y="100" class="dg-s dg-c">Standards to follow</text>
          <rect x="30" y="130" width="220" height="70" rx="10" class="dg-acc"/>
          <text x="140" y="158" class="dg-t dg-c">Reference Library</text>
          <text x="140" y="180" class="dg-s dg-c">Guidance, templates, patterns</text>
          <rect x="270" y="130" width="220" height="70" rx="10" class="dg-acc"/>
          <text x="380" y="158" class="dg-t dg-c">Governance Log</text>
          <text x="380" y="180" class="dg-s dg-c">Governance decisions and compliance</text>
        </svg>
        <figcaption>The four parts of the Architecture Repository. Governance Log entries show how decisions were made and checked.</figcaption>
      </figure>
      <h3>Enterprise Continuum</h3>
      <p>It has two parts. The <strong>Architecture Continuum</strong> describes architecture assets. The <strong>Solutions Continuum</strong> describes implementations. Both move through four stages: <strong>Foundation, Common Systems, Industry, Organisation-specific</strong>.</p>
      <figure class="diagram">
        <svg viewBox="0 0 520 200" role="img" aria-label="Enterprise Continuum: two rows, Architecture and Solutions, each moving from Foundation to Organisation-specific">
          <defs><marker id="cont-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="dg-ah"/></marker></defs>
          <text x="171" y="35" class="dg-t dg-c">Foundation</text>
          <text x="271" y="35" class="dg-t dg-c">Common</text>
          <text x="371" y="35" class="dg-t dg-c">Industry</text>
          <text x="471" y="35" class="dg-t dg-c">Organisation</text>
          <rect x="8" y="60" width="108" height="48" rx="8" class="dg-acc"/>
          <text x="62" y="84" class="dg-t dg-c">Architecture</text>
          <text x="62" y="100" class="dg-s dg-c">Continuum</text>
          <rect x="8" y="116" width="108" height="48" rx="8" class="dg-acc"/>
          <text x="62" y="140" class="dg-t dg-c">Solutions</text>
          <text x="62" y="156" class="dg-s dg-c">Continuum</text>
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
        <figcaption>The Enterprise Continuum. Architecture assets (top row) and implementations (bottom row) both move from generic to organisation-specific. Examples are illustrative.</figcaption>
      </figure>
      <h3>Architecture Capability Framework</h3>
      <p>Covers the governance structure, roles and responsibilities, skills, processes and tools needed to run architecture across the enterprise.</p>
    `,
  },
  {
    id: "exam",
    title: "7. Exam strategy",
    minutes: 6,
    html: `
      <h3>Level 1 (Foundation)</h3>
      <ul>
        <li>Multiple-choice questions testing recall and understanding.</li>
        <li>Closed book. Check the current question count, time limit and pass mark on <strong>opengroup.org</strong>, as these can change.</li>
      </ul>
      <h3>Level 2 (Certified)</h3>
      <ul>
        <li>Scenario-based questions that test application.</li>
        <li>Open book, so know where things are in the TOGAF Standard.</li>
      </ul>
      <h3>Study habits</h3>
      <ul>
        <li>Learn the ADM phases in order, with their inputs and outputs.</li>
        <li>Learn exact definitions. Distractors often use near-synonyms.</li>
        <li>Do timed practice questions and review every wrong answer.</li>
      </ul>
    `,
  },
];

/* Quiz questions. `lesson` links each question to its lesson.
   `a` is the index of the correct option. */
window.QUESTIONS = [
  { lesson: "intro", q: "What is the step-by-step cycle at the centre of TOGAF called?",
    options: ["Enterprise Continuum", "Architecture Development Method (ADM)", "Architecture Repository", "Capability Framework"],
    a: 1, explain: "The ADM is the core iterative method in TOGAF." },
  { lesson: "intro", q: "What are the two parts of the TOGAF 10 Standard?",
    options: ["Level 1 and Level 2", "Fundamental Content and Series Guides", "ADM and Repository", "Foundation and Industry"],
    a: 1, explain: "TOGAF 10 separates Fundamental Content from topic-specific Series Guides." },
  { lesson: "adm", q: "Which phase produces the Statement of Architecture Work?",
    options: ["Preliminary", "A: Architecture Vision", "B: Business Architecture", "H: Architecture Change Management"],
    a: 1, explain: "Phase A starts the cycle and produces the Statement of Architecture Work and Architecture Vision." },
  { lesson: "adm", q: "Which phase handles Migration Planning?",
    options: ["E: Opportunities & Solutions", "F: Migration Planning", "G: Implementation Governance", "D: Technology Architecture"],
    a: 1, explain: "Phase F prioritises work packages and produces the implementation and migration plan." },
  { lesson: "adm", q: "Which phase produces the Architecture Contract?",
    options: ["E: Opportunities & Solutions", "F: Migration Planning", "G: Implementation Governance", "H: Architecture Change Management"],
    a: 2, explain: "Phase G uses the Architecture Contract to govern implementation." },
  { lesson: "adm", q: "Where does Requirements Management sit in the ADM?",
    options: ["After Phase H only", "In the Preliminary Phase only", "At the centre, feeding every phase", "Inside Phase A only"],
    a: 2, explain: "Requirements Management is at the centre and runs through all phases." },
  { lesson: "phases-abd", q: "Which four architecture domains make up BDAT?",
    options: ["Business, Data, Application, Technology", "Basic, Design, Analysis, Test", "Build, Deploy, Address, Track", "Business, Development, Architecture, Team"],
    a: 0, explain: "BDAT stands for Business, Data, Application and Technology." },
  { lesson: "phases-abd", q: "Phase C covers which two architecture domains?",
    options: ["Business and Technology", "Data and Application", "Application and Technology", "Business and Data"],
    a: 1, explain: "Phase C (Information Systems) covers Data and Application architecture." },
  { lesson: "phases-abd", q: "What does a gap analysis compare?",
    options: ["Stakeholders and concerns", "Baseline and target architectures", "Principles and requirements", "Standards and guidelines"],
    a: 1, explain: "Gap analysis compares baseline and target architectures to identify missing, changed or redundant elements." },
  { lesson: "phases-efgh", q: "Which phase groups gaps into work packages?",
    options: ["Phase B", "Phase D", "Phase E", "Phase H"],
    a: 2, explain: "Phase E consolidates gaps and groups them into work packages." },
  { lesson: "phases-efgh", q: "What does Phase H manage?",
    options: ["Initial vision", "Changes to the architecture over time", "Vendor selection", "Stakeholder mapping"],
    a: 1, explain: "Phase H manages architecture change, including starting new ADM cycles." },
  { lesson: "concepts", q: "What is the difference between an ABB and an SBB?",
    options: ["ABBs are products; SBBs are concepts", "ABBs are conceptual; SBBs are concrete implementations", "ABBs are for Phase A only; SBBs for Phase H", "There is no difference"],
    a: 1, explain: "ABBs specify what is needed. SBBs are the products or vendors that implement them." },
  { lesson: "concepts", q: "Which three parts make up an architecture principle?",
    options: ["Statement, rationale, implications", "Goal, metric, owner", "Input, process, output", "Name, date, version"],
    a: 0, explain: "A principle has a statement, a rationale and implications." },
  { lesson: "concepts", q: "What is a viewpoint?",
    options: ["A specific diagram for one stakeholder", "The conventions for constructing a type of view", "A stakeholder's job title", "A list of risks"],
    a: 1, explain: "A viewpoint defines the conventions. A view is an instance that addresses specific concerns." },
  { lesson: "concepts", q: "Which architecture level is enterprise-wide direction?",
    options: ["Capability", "Segment", "Strategic", "Operational"],
    a: 2, explain: "The three TOGAF 10 levels are Strategic, Segment and Capability." },
  { lesson: "repo-continuum", q: "Which Repository part stores standards the organisation must or should follow?",
    options: ["Architecture Landscape", "Standards Information Base", "Reference Library", "Governance Log"],
    a: 1, explain: "The Standards Information Base holds the standards." },
  { lesson: "repo-continuum", q: "What are the four stages of the Enterprise Continuum?",
    options: ["Foundation, Common Systems, Industry, Organisation-specific", "Plan, Build, Run, Retire", "Strategic, Segment, Capability, Solution", "Bronze, Silver, Gold, Platinum"],
    a: 0, explain: "Both continuums move through these four stages." },
  { lesson: "repo-continuum", q: "Which continuum describes implementations rather than architecture assets?",
    options: ["Architecture Continuum", "Solutions Continuum", "Governance Continuum", "Reference Continuum"],
    a: 1, explain: "The Solutions Continuum describes implementations; the Architecture Continuum describes architecture assets." },
  { lesson: "exam", q: "Which exam level is open book?",
    options: ["Level 1", "Level 2", "Both", "Neither"],
    a: 1, explain: "Level 2 is open book and scenario-based. Level 1 is closed book." },
];
