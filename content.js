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
      <div class="card"><strong>Remember:</strong> phases B, C and D each develop a baseline and a target architecture, then compare them.</div>
    `,
  },
  {
    id: "phases-efgh",
    title: "4. Phases E to H and Requirements Management",
    minutes: 12,
    html: `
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
      <h3>Architecture levels</h3>
      <ul>
        <li><strong>Strategic:</strong> enterprise-wide direction.</li>
        <li><strong>Segment:</strong> a major part of the enterprise, such as a business unit.</li>
        <li><strong>Capability:</strong> a specific capability or solution area.</li>
      </ul>
      <h3>Building blocks</h3>
      <ul>
        <li><strong>Architecture Building Blocks (ABBs):</strong> conceptual. They specify <em>what</em> is needed.</li>
        <li><strong>Solution Building Blocks (SBBs):</strong> concrete products or vendors that implement the ABBs.</li>
      </ul>
      <h3>Architecture principles</h3>
      <p>Each principle has a <strong>statement</strong>, a <strong>rationale</strong> and <strong>implications</strong>. A principle is a general rule guiding decisions. A requirement is a specific, testable need. Don't confuse them.</p>
      <h3>Stakeholders, concerns, views and viewpoints</h3>
      <ul>
        <li>Stakeholders have <strong>concerns</strong>.</li>
        <li>A <strong>viewpoint</strong> defines the conventions for a type of view.</li>
        <li>A <strong>view</strong> is what addresses the concerns of particular stakeholders.</li>
      </ul>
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
      <h3>Enterprise Continuum</h3>
      <p>It has two parts. The <strong>Architecture Continuum</strong> describes architecture assets. The <strong>Solutions Continuum</strong> describes implementations. Both move through four stages: <strong>Foundation, Common Systems, Industry, Organisation-specific</strong>.</p>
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
