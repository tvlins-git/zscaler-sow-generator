const USER_RANGE_LABELS = {
  "0-1000": "0 – 1,000 users",
  "1000-5000": "1,000 – 5,000 users",
  "5000-15000": "5,000 – 15,000 users",
  "15000-25000": "15,000 – 25,000 users",
  "above-25000": "Above 25,000 users",
};

/** Keys must match the first column in data/sow-estimates.csv */
const USER_RANGE_CSV_KEY = {
  "0-1000": "0 - 1,000",
  "1000-5000": "1,000 - 5,000",
  "5000-15000": "5,000 - 15,000",
  "15000-25000": "15,000 - 25,000",
  "above-25000": "Above 25,000",
};

const ESTIMATES_CSV_PATH = "data/sow-estimates.csv";

const PHASES = [
  { id: "plan", label: "Plan & Design" },
  { id: "implement", label: "Implement" },
  { id: "optimize", label: "Optimize" },
  { id: "operate", label: "Operate" },
];

const PHASE_WEIGHTS = {
  plan: 0.25,
  implement: 0.45,
  optimize: 0.2,
  operate: 0.1,
};

/** Responsible = full effort; Consulted = advisory; Out of Scope = excluded */
const ROLE_OPTIONS = [
  { value: "responsible", label: "Responsible" },
  { value: "consulted", label: "Consulted" },
  { value: "", label: "Out of Scope" },
];

const ROLE_MULTIPLIER = {
  responsible: 1,
  consulted: 0.35,
  "": 0,
};

const PARTY = {
  ps: "Zscaler PS",
  partner: "Partner",
};

const PRODUCT_LIST = [
  "ZIA",
  "ZPA",
  "ZDX",
  "Inline Web DLP",
  "Endpoint DLP",
  "Classification",
];

const SCALE = {
  "0-1000": { tier: "Small", pilotUsers: "50–150" },
  "1000-5000": { tier: "Medium", pilotUsers: "150–500" },
  "5000-15000": { tier: "Large", pilotUsers: "500–1,500" },
  "15000-25000": { tier: "Enterprise", pilotUsers: "1,000–2,500" },
  "above-25000": { tier: "Global Enterprise", pilotUsers: "2,000–5,000" },
};

const PHASE_NARRATIVE = {
  plan: "Requirements, architecture, design documents, and signed-off implementation plan.",
  implement: "Build, configure, pilot, and production rollout per agreed design.",
  optimize: "Tuning, false-positive reduction, performance validation, and policy refinement.",
  operate: "Handover, runbooks, admin training, and transition to steady-state operations.",
};

const PRODUCT_SCOPE = {
  ZIA: {
    title: "Zscaler Internet Access (ZIA)",
    objectives: [
      "Design and implement secure internet and SaaS access with user- and group-based policies.",
      "Integrate identity providers (IdP) for SSO and SCIM-based user provisioning.",
      "Configure URL filtering, SSL inspection, cloud firewall, and sandbox policies aligned to risk appetite.",
    ],
    deliverables: [
      "ZIA architecture and traffic flow documentation",
      "IdP integration (SAML/OIDC) and directory sync design",
      "Pilot and production policy sets (URL, SSL, firewall, sandbox)",
      "PAC/GRE/IPSec or Zscaler Client Connector forwarding design",
      "Operations runbook and admin handover",
    ],
  },
  ZPA: {
    title: "Zscaler Private Access (ZPA)",
    objectives: [
      "Replace or augment legacy VPN with zero-trust application access.",
      "Publish internal applications via App Connectors without inbound firewall holes.",
      "Enforce least-privilege access by user, group, device posture, and application segment.",
    ],
    deliverables: [
      "ZPA reference architecture (connectors, log streaming, IdP)",
      "Application segment inventory and access policy matrix",
      "App Connector deployment plan (on-prem and/or cloud)",
      "Browser Access / ZPA Client configuration for prioritized apps",
      "Runbook for connector health, scaling, and break-glass access",
    ],
  },
  ZDX: {
    title: "Zscaler Digital Experience (ZDX)",
    objectives: [
      "Establish end-to-end digital experience monitoring for key SaaS and private applications.",
      "Baseline user experience metrics and define operational response playbooks.",
      "Correlate ZDX insights with ZIA/ZPA paths for faster incident triage.",
    ],
    deliverables: [
      "ZDX scope definition (locations, departments, critical apps)",
      "Probe and application template configuration",
      "Executive and operational dashboards (Wi‑Fi, last-mile, app performance)",
      "Alerting thresholds and ITSM integration design",
      "Adoption guide for service desk and NOC teams",
    ],
  },
  "Inline Web DLP": {
    title: "Inline Web DLP (Cloud DLP)",
    objectives: [
      "Prevent unauthorized exfiltration of sensitive data over web and SaaS channels.",
      "Align DLP dictionaries and engines with regulatory and data classification requirements.",
      "Integrate inline enforcement with ZIA SSL inspection and SaaS security policies.",
    ],
    deliverables: [
      "Data protection requirements matrix (PII, PCI, PHI, IP, etc.)",
      "DLP dictionary, pattern, and ML classifier configuration",
      "Policy sets for block, allow, coach, and quarantine actions",
      "Incident workflow and false-positive tuning playbook",
      "Reporting for compliance and security operations",
    ],
  },
  "Endpoint DLP": {
    title: "Endpoint DLP",
    objectives: [
      "Extend data protection to endpoints for removable media, printers, clipboards, and local apps.",
      "Harmonize endpoint rules with inline web DLP and classification outcomes where applicable.",
      "Deploy and operationalize Zscaler Endpoint DLP agents at scale.",
    ],
    deliverables: [
      "Endpoint DLP policy design (channels, actions, exclusions)",
      "Agent packaging and deployment plan (MDM/SCCM/Intune integration)",
      "Pilot group validation and performance impact assessment",
      "SOC runbook for endpoint DLP incidents",
      "Phased production rollout schedule by region or business unit",
    ],
  },
  Classification: {
    title: "Data Classification",
    objectives: [
      "Define and apply consistent data classification labels across cloud and endpoint channels.",
      "Map classification tags to DLP and access policies for automated enforcement.",
      "Establish governance for label maintenance and policy updates.",
    ],
    deliverables: [
      "Classification taxonomy (e.g., Public, Internal, Confidential, Restricted)",
      "Labeling rules and integration with Microsoft Information Protection or equivalents (as applicable)",
      "Policy mapping: classification → DLP / ZIA / endpoint actions",
      "Data steward RACI and review cadence",
      "User awareness micro-training for handling labeled data",
    ],
  },
};

const form = document.getElementById("sow-form");
const output = document.getElementById("sow-output");
const formError = document.getElementById("form-error");
const toolbar = document.getElementById("toolbar-actions");
const copyBtn = document.getElementById("copy-sow");
const printBtn = document.getElementById("print-sow");
const downloadBtn = document.getElementById("download-sow");
const downloadDocBtn = document.getElementById("download-doc");
const responsibilitySection = document.getElementById("responsibility-section");
const responsibilityMatrices = document.getElementById("responsibility-matrices");
const productGrid = document.getElementById("product-grid");
const psHoursBanner = document.getElementById("ps-hours-banner");
const psHoursTotal = document.getElementById("ps-hours-total");

let lastPlainText = "";
/** @type {{ byUserRange: Record<string, Record<string, number>> } | null} */
let estimatesTable = null;

initResponsibilityUI();
syncResponsibilityMatrices();
loadEstimatesTable();
wireLivePreview();

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formError.hidden = true;

  const userRange = form.userRange.value;
  const products = getSelectedProducts();
  const customerName = form.customerName.value.trim();
  const projectName = form.projectName.value.trim();

  if (!userRange) {
    showError("Please select a user range.");
    return;
  }
  if (products.length === 0) {
    showError("Please select at least one product.");
    return;
  }
  if (!estimatesTable) {
    showError("Hour estimates are still loading. Try again in a moment.");
    return;
  }

  const responsibilities = collectResponsibilities(products);
  let sow;
  try {
    sow = buildSow({
      userRange,
      products,
      responsibilities,
      customerName,
      projectName,
    });
  } catch (error) {
    showError(error.message || "Could not calculate estimates.");
    return;
  }
  lastPlainText = sow.plainText;
  output.classList.remove("sow-placeholder");
  output.innerHTML = sow.html;
  toolbar.hidden = false;
});

form.addEventListener("reset", () => {
  formError.hidden = true;
  syncResponsibilityMatrices();
  renderHoursPreview();
  output.classList.add("sow-placeholder");
  output.innerHTML =
    "<p>Choose a user range and at least one product, configure phase responsibility, then select <strong>Generate Statement of Work</strong>.</p>";
  toolbar.hidden = true;
  lastPlainText = "";
});

productGrid.addEventListener("change", (event) => {
  if (event.target.name === "products") {
    syncResponsibilityMatrices();
  }
});

copyBtn.addEventListener("click", async () => {
  if (!lastPlainText) return;
  await navigator.clipboard.writeText(lastPlainText);
  copyBtn.textContent = "Copied!";
  setTimeout(() => {
    copyBtn.textContent = "Copy";
  }, 1800);
});

printBtn.addEventListener("click", () => window.print());

downloadBtn.addEventListener("click", () => {
  if (!lastPlainText) return;
  const blob = new Blob([lastPlainText], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "zscaler-statement-of-work.txt";
  anchor.click();
  URL.revokeObjectURL(url);
});

downloadDocBtn.addEventListener("click", () => {
  if (!lastPlainText) return;
  const bodyHtml = escapeHtml(lastPlainText).replace(/\n/g, "<br>");
  const html =
    "<!DOCTYPE html>" +
    "<html><head><meta charset=\"utf-8\"><title>Zscaler Statement of Work</title></head>" +
    "<body style=\"font-family:Arial,Helvetica,sans-serif;font-size:11pt;white-space:normal;\">" +
    bodyHtml +
    "</body></html>";
  const blob = new Blob([html], { type: "application/msword;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "zscaler-statement-of-work.doc";
  a.click();
  URL.revokeObjectURL(url);
});

function initResponsibilityUI() {
  productGrid.querySelectorAll('input[name="products"]').forEach((input) => {
    input.addEventListener("change", syncResponsibilityMatrices);
  });
}

function wireLivePreview() {
  form.userRange.addEventListener("change", renderHoursPreview);
  productGrid.addEventListener("change", renderHoursPreview);
  renderHoursPreview();
}

function getSelectedProducts() {
  return [...form.querySelectorAll('input[name="products"]:checked')].map((el) => el.value);
}

function roleSelectName(product, phaseId) {
  // legacy (single select) name kept unused intentionally
  return `role-${slug(product)}-${phaseId}`;
}

function partyRoleSelectName(product, phaseId, party) {
  return `role-${slug(product)}-${phaseId}-${party}`;
}

function slug(value) {
  return value.toLowerCase().replace(/\s+/g, "-");
}

function syncResponsibilityMatrices() {
  const products = getSelectedProducts();
  responsibilitySection.hidden = products.length === 0;

  const existing = new Set(
    [...responsibilityMatrices.querySelectorAll("[data-product]")].map(
      (el) => el.dataset.product
    )
  );
  const selected = new Set(products);

  existing.forEach((product) => {
    if (!selected.has(product)) {
      responsibilityMatrices.querySelector(`[data-product="${cssEscape(product)}"]`)?.remove();
    }
  });

  products.forEach((product) => {
    if (!existing.has(product)) {
      responsibilityMatrices.appendChild(buildProductMatrix(product));
    }
  });

  renderHoursPreview();
}

function cssEscape(value) {
  if (typeof CSS !== "undefined" && CSS.escape) {
    return CSS.escape(value);
  }
  return value.replace(/"/g, '\\"');
}

function buildProductMatrix(product) {
  const wrap = document.createElement("div");
  wrap.className = "product-matrix";
  wrap.dataset.product = product;

  const title = document.createElement("h4");
  title.className = "product-matrix-title";
  title.textContent = product;
  wrap.appendChild(title);

  const table = document.createElement("table");
  table.className = "matrix-table";
  table.innerHTML = `
    <thead>
      <tr>
        <th scope="col">Phase</th>
        <th scope="col">Zscaler PS</th>
        <th scope="col">Partner</th>
      </tr>
    </thead>
    <tbody></tbody>
  `;
  const tbody = table.querySelector("tbody");

  PHASES.forEach((phase) => {
    const row = document.createElement("tr");
    const phaseCell = document.createElement("th");
    phaseCell.scope = "row";
    phaseCell.textContent = phase.label;

    const psCell = document.createElement("td");
    const partnerCell = document.createElement("td");

    const psSelect = buildRoleSelect(product, phase, "ps");
    const partnerSelect = buildRoleSelect(product, phase, "partner");

    // Defaults:
    // - Plan & Design + Implement: PS = Responsible, Partner = Consulted
    // - Optimize + Operate: both Out of Scope
    if (phase.id === "optimize" || phase.id === "operate") {
      psSelect.value = "";
      partnerSelect.value = "";
    } else {
      psSelect.value = "responsible";
      partnerSelect.value = "consulted";
    }

    psCell.appendChild(psSelect);
    partnerCell.appendChild(partnerSelect);

    row.appendChild(phaseCell);
    row.appendChild(psCell);
    row.appendChild(partnerCell);
    tbody.appendChild(row);
  });

  wrap.appendChild(table);
  return wrap;
}

function buildRoleSelect(product, phase, party) {
  const select = document.createElement("select");
  select.name = partyRoleSelectName(product, phase.id, party);
  select.dataset.product = product;
  select.dataset.phase = phase.id;
  select.dataset.party = party;
  select.setAttribute(
    "aria-label",
    `${product} – ${phase.label} – ${PARTY[party]} responsibility`
  );

  ROLE_OPTIONS.forEach((opt) => {
    const option = document.createElement("option");
    option.value = opt.value;
    option.textContent = opt.label;
    select.appendChild(option);
  });

  select.addEventListener("change", () => enforceRoleRules(product, phase.id, party));
  return select;
}

function enforceRoleRules(product, phaseId, changedParty) {
  const ps = form.querySelector(
    `select[name="${partyRoleSelectName(product, phaseId, "ps")}"]`
  );
  const partner = form.querySelector(
    `select[name="${partyRoleSelectName(product, phaseId, "partner")}"]`
  );
  if (!ps || !partner) return;
  const other = changedParty === "ps" ? partner : ps;
  const current = changedParty === "ps" ? ps : partner;

  // If one is set to Responsible, default the other to Consulted when it would otherwise collide.
  if (current.value === "responsible") {
    if (other.value === "responsible") {
      other.value = "consulted";
    }
    return;
  }

  // General rule: Zscaler PS and Partner cannot have the same value.
  // Resolve collisions by cycling the *other* party's value in a simple sequence.
  if (ps.value === partner.value) {
    const cycle = ["responsible", "consulted", ""];
    const idx = cycle.indexOf(other.value);
    const next = cycle[(idx + 1 + cycle.length) % cycle.length];
    other.value = next;
  }

  renderHoursPreview();
}

function collectResponsibilities(products) {
  const map = {};
  products.forEach((product) => {
    map[product] = {};
    PHASES.forEach((phase) => {
      const ps = form.querySelector(
        `select[name="${partyRoleSelectName(product, phase.id, "ps")}"]`
      );
      const partner = form.querySelector(
        `select[name="${partyRoleSelectName(product, phase.id, "partner")}"]`
      );
      map[product][phase.id] = {
        ps: ps ? ps.value : "",
        partner: partner ? partner.value : "",
      };
    });
  });
  return map;
}

function formatRoleLabel(role) {
  const found = ROLE_OPTIONS.find((o) => o.value === role);
  return found ? found.label : "Out of Scope";
}

async function loadEstimatesTable() {
  try {
    const response = await fetch(ESTIMATES_CSV_PATH, { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const text = await response.text();
    estimatesTable = parseEstimatesCsv(text);
  } catch (error) {
    console.warn("Could not load estimates CSV; using embedded copy.", error);
    estimatesTable = parseEstimatesCsv(EMBEDDED_ESTIMATES_CSV);
  }

  renderHoursPreview();
}

/** Fallback when opening via file:// or if fetch fails */
const EMBEDDED_ESTIMATES_CSV = `,ZIA,ZPA,ZDX,Inline Web DLP,Endpoint DLP,Classification
"0 - 1,000",1,5,50,500,5000,50000
"1,000 - 5,000",1,10,100,1000,10000,100000
"5,000 - 15,000",2,20,200,2000,20000,200000
"15,000 - 25,000",3,30,300,3000,30000,300000
"Above 25,000",4,40,400,4000,40000,400000`;

function parseCsvLine(line) {
  const cells = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
      continue;
    }
    if (ch === "," && !inQuotes) {
      cells.push(current.trim());
      current = "";
      continue;
    }
    current += ch;
  }
  cells.push(current.trim());
  return cells;
}

function parseEstimatesCsv(text) {
  const lines = text
    .trim()
    .split(/\r?\n/)
    .filter((line) => line.trim().length > 0);
  if (lines.length < 2) {
    throw new Error("Estimates CSV is empty or invalid.");
  }

  const productHeaders = parseCsvLine(lines[0]).slice(1);
  const byUserRange = {};

  for (let i = 1; i < lines.length; i++) {
    const cols = parseCsvLine(lines[i]);
    const rangeKey = cols[0];
    byUserRange[rangeKey] = {};
    productHeaders.forEach((product, idx) => {
      const raw = cols[idx + 1] ?? "0";
      byUserRange[rangeKey][product] = Number(String(raw).replace(/,/g, "")) || 0;
    });
  }

  return { byUserRange };
}

function getProductBaseHours(userRange, product) {
  const csvKey = USER_RANGE_CSV_KEY[userRange];
  const row = estimatesTable?.byUserRange[csvKey];
  if (!row) return null;
  return row[product] ?? 0;
}

function computeEffort(userRange, products, responsibilities) {
  let maxHours = 0;
  let psHours = 0;
  let partnerHours = 0;
  const breakdown = [];
  const byProduct = [];

  products.forEach((product) => {
    const baseHours = getProductBaseHours(userRange, product);
    if (baseHours === null) {
      throw new Error(`No estimate row for user range "${USER_RANGE_CSV_KEY[userRange]}".`);
    }

    let productPs = 0;
    let productPartner = 0;
    let productMax = 0;

    PHASES.forEach((phase) => {
      const phaseBase = baseHours * PHASE_WEIGHTS[phase.id];
      productMax += phaseBase;

      const roles = responsibilities[product]?.[phase.id] ?? { ps: "", partner: "" };
      const psMult = ROLE_MULTIPLIER[roles.ps] ?? 0;
      const partnerMult = ROLE_MULTIPLIER[roles.partner] ?? 0;

      const phasePs = phaseBase * psMult;
      const phasePartner = phaseBase * partnerMult;
      const phaseTotal = phasePs + phasePartner;

      productPs += phasePs;
      productPartner += phasePartner;
      psHours += phasePs;
      partnerHours += phasePartner;

      breakdown.push({
        product,
        phase: phase.label,
        phaseId: phase.id,
        baseHours: roundHours(phaseBase),
        psHours: roundHours(phasePs),
        partnerHours: roundHours(phasePartner),
        psRole: roles.ps,
        partnerRole: roles.partner,
        psRoleLabel: formatRoleLabel(roles.ps),
        partnerRoleLabel: formatRoleLabel(roles.partner),
        effortPct: phaseBase > 0 ? Math.round((phaseTotal / phaseBase) * 100) : 0,
      });
    });

    maxHours += productMax;
    byProduct.push({
      product,
      baseHours,
      psHours: roundHours(productPs),
      partnerHours: roundHours(productPartner),
      totalHours: roundHours(productPs + productPartner),
    });
  });

  const totalHours = roundHours(psHours + partnerHours);
  const maxBaselineHours = roundHours(maxHours);

  return {
    breakdown,
    byProduct,
    psHours: roundHours(psHours),
    partnerHours: roundHours(partnerHours),
    totalHours,
    maxBaselineHours,
    effortPctOfBaseline:
      maxBaselineHours > 0 ? Math.round((totalHours / maxBaselineHours) * 100) : 0,
  };
}

function roundHours(value) {
  return Math.round(value * 10) / 10;
}

function formatHours(value) {
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

function renderHoursPreview() {
  if (!psHoursBanner || !psHoursTotal) return;

  const userRange = form.userRange.value;
  const products = getSelectedProducts();

  if (!userRange || products.length === 0 || !estimatesTable) {
    psHoursBanner.hidden = true;
    return;
  }

  const responsibilities = collectResponsibilities(products);
  let effort;
  try {
    effort = computeEffort(userRange, products, responsibilities);
  } catch {
    psHoursBanner.hidden = true;
    return;
  }

  psHoursTotal.textContent = formatHours(effort.psHours);
  psHoursBanner.hidden = false;
}

function showError(message) {
  formError.textContent = message;
  formError.hidden = false;
}

function buildSow({ userRange, products, responsibilities, customerName, projectName }) {
  const scale = SCALE[userRange];
  const userLabel = USER_RANGE_LABELS[userRange];
  const effort = computeEffort(userRange, products, responsibilities);
  const today = new Date().toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const title = projectName || `Zscaler Implementation – ${products.join(", ")}`;
  const client = customerName || "[Customer Name]";

  const lines = [];

  const push = (...items) => lines.push(...items);

  push("STATEMENT OF WORK");
  push(`Project: ${title}`);
  push(`Customer: ${client}`);
  push(`Date: ${today}`);
  push(`User scale: ${userLabel} (${scale.tier} deployment)`);
  push(`Products in scope: ${products.join(", ")}`);
  push("");

  push("1. EXECUTIVE SUMMARY");
  push(
    `This Statement of Work defines services to design, implement, optimize, and operationalize Zscaler for ${client}. The engagement covers ${products.join(", ")} for approximately ${userLabel}.`,
    `Implementation is structured in four phases for every product: Plan & Design, Implement, Optimize, and Operate.`,
    `Estimated Zscaler Professional Services effort: ${formatHours(effort.psHours)} hours.`
  );
  push("");

  push("2. IMPLEMENTATION PHASES (ALL PRODUCTS)");
  PHASES.forEach((phase, i) => {
    push(`  ${i + 1}. ${phase.label} – ${PHASE_NARRATIVE[phase.id]}`);
  });
  push("");

  push("3. RESPONSIBILITY MATRIX");
  push(
    "Legend: Responsible = delivery ownership (full effort). Consulted = advisory input (~35% effort). Blank = out of scope (0% effort)."
  );
  products.forEach((product) => {
    push("");
    push(`  ${product}`);
    PHASES.forEach((phase) => {
      const r = responsibilities[product][phase.id];
      push(
        `    • ${phase.label}: Zscaler PS = ${formatRoleLabel(r.ps)}; Partner = ${formatRoleLabel(
          r.partner
        )}`
      );
    });
  });
  push("");

  push("4. SCOPE OF SERVICES BY PRODUCT");
  products.forEach((product, index) => {
    const spec = PRODUCT_SCOPE[product];
    push("");
    push(`4.${index + 1} ${spec.title}`);
    push("Objectives:");
    spec.objectives.forEach((item) => push(`  • ${item}`));
    push("Deliverables:");
    spec.deliverables.forEach((item) => push(`  • ${item}`));
    push("Phase applicability (based on responsibility selections):");
    PHASES.forEach((phase) => {
      const r = responsibilities[product][phase.id];
      if (r.ps) {
        push(
          `  • ${phase.label} (Zscaler PS): ${formatRoleLabel(r.ps)} – ${PHASE_NARRATIVE[phase.id]}`
        );
      }
      if (r.partner) {
        push(
          `  • ${phase.label} (Partner): ${formatRoleLabel(r.partner)} – ${PHASE_NARRATIVE[phase.id]}`
        );
      }
    });
  });
  push("");

  push("5. OUT OF SCOPE (unless added by change order)");
  push("  • Zscaler subscription licensing and procurement");
  push("  • Major network redesign unrelated to Zscaler traffic steering");
  push("  • Custom software development or SIEM content beyond agreed integrations");
  push("  • End-user device rebuilds or desktop operating system upgrades");
  push("  • Phases marked blank in the responsibility matrix");
  push("");

  push("6. CUSTOMER RESPONSIBILITIES");
  push("  • Executive sponsor and project manager with decision authority");
  push("  • Timely access to IdP, directory, change windows, and test users");
  push("  • Network and traffic-steering changes per agreed design");
  push("  • Application owners for ZPA validation");
  push("  • Security and legal review of DLP/classification policies");
  push("");

  push("7. ESTIMATED EFFORT");
  push(`  • Zscaler Professional Services: ${formatHours(effort.psHours)} hours`);
  push(`  • Pilot cohort (Implement phase): ${scale.pilotUsers} users`);
  push("");

  push("8. ACCEPTANCE CRITERIA");
  push("  • Plan & Design sign-off per product in scope");
  push("  • Implement phase pilot success criteria met");
  push("  • Optimize phase tuning goals documented and achieved");
  push("  • Operate phase handover and runbooks accepted");
  push("");

  push("9. COMMERCIALS");
  push(
    "Fees, expenses, invoicing schedule, and payment terms are defined in the Master Services Agreement or accompanying order form. Partner Responsible effort is typically contracted separately."
  );
  push("");

  push("10. SIGNATURES");
  push("Authorized by Customer: _________________________  Date: __________");
  push("Authorized by Service Provider: __________________  Date: __________");

  const plainText = lines.join("\n");

  const html = buildSowHtml({
    title,
    client,
    today,
    userLabel,
    scale,
    products,
    responsibilities,
    effort,
    lines,
  });

  return { plainText, html };
}

function buildSowHtml({
  title,
  client,
  today,
  userLabel,
  scale,
  products,
  responsibilities,
  effort,
}) {
  const parts = [
    `<div class="sow-document">`,
    `<div class="sow-meta">`,
    `<div><strong>Project:</strong> ${escapeHtml(title)}</div>`,
    `<div><strong>Customer:</strong> ${escapeHtml(client)}</div>`,
    `<div><strong>Date:</strong> ${escapeHtml(today)}</div>`,
    `<div><strong>User scale:</strong> ${escapeHtml(userLabel)} (${escapeHtml(scale.tier)})</div>`,
    `<div><strong>Products:</strong> ${escapeHtml(products.join(", "))}</div>`,
    `</div>`,
    `<h3>1. Executive Summary</h3>`,
    `<p>Services cover ${escapeHtml(products.join(", "))} using four phases. Estimated Zscaler PS effort: <strong>${escapeHtml(formatHours(effort.psHours))} hours</strong>.</p>`,
    `<h3>2. Implementation Phases</h3><ol>`,
  ];

  PHASES.forEach((phase) => {
    parts.push(
      `<li><strong>${escapeHtml(phase.label)}</strong> – ${escapeHtml(PHASE_NARRATIVE[phase.id])}</li>`
    );
  });
  parts.push(`</ol>`);

  parts.push(`<h3>3. Responsibility Matrix</h3>`);
  parts.push(
    `<p class="sow-legend">Responsible = full effort · Consulted ≈ 35% · Blank = excluded</p>`
  );
  parts.push(`<table class="sow-table"><thead><tr><th>Product</th><th>Phase</th><th>Zscaler PS</th><th>Partner</th>`);
  parts.push(`</tr></thead><tbody>`);
  products.forEach((product) => {
    PHASES.forEach((phase) => {
      const r = responsibilities[product][phase.id];
      parts.push(
        `<tr><th scope="row">${escapeHtml(product)}</th><td>${escapeHtml(
          phase.label
        )}</td><td>${escapeHtml(formatRoleLabel(r.ps))}</td><td>${escapeHtml(
          formatRoleLabel(r.partner)
        )}</td></tr>`
      );
    });
  });
  parts.push(`</tbody></table>`);

  parts.push(`<h3>4. Scope by Product</h3>`);
  products.forEach((product) => {
    const spec = PRODUCT_SCOPE[product];
    parts.push(`<h4>${escapeHtml(spec.title)}</h4><ul>`);
    spec.objectives.forEach((item) => parts.push(`<li>${escapeHtml(item)}</li>`));
    parts.push(`</ul>`);
  });

  parts.push(
    `<h3>5. Estimated Effort</h3>`,
    `<p><strong>Zscaler Professional Services:</strong> ${escapeHtml(formatHours(effort.psHours))} hours</p>`,
    `<h3>6. Acceptance &amp; Signatures</h3>`,
    `<p>Sign-off required at the end of each phase per product. Commercial terms per MSA/order form.</p>`,
    `</div>`
  );

  return parts.join("");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
