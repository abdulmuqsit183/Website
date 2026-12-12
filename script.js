const $ = (id) => document.getElementById(id);
let latest = null;

const number = (id) => Number($(id).value);

const fmt = (value, digits = 2) =>
  new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: digits
  }).format(value);

const rupees = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);

function scrollToCalculator() {
  $("calculator").scrollIntoView({ behavior: "smooth" });
}

$("navStart").addEventListener("click", scrollToCalculator);
$("heroStart").addEventListener("click", scrollToCalculator);


// EQUIPMENT PROFILES

const equipmentProfiles = {
  furnace: {
    temp: 300,
    flow: 0.50,
    cp: 1.10,
    powerConsumed: 75
  },

  boiler: {
    temp: 220,
    flow: 0.35,
    cp: 1.10,
    powerConsumed: 30
  },

  compressor: {
    temp: 90,
    flow: 0.25,
    cp: 1.005,
    powerConsumed: 22
  },

  generator: {
    temp: 350,
    flow: 0.18,
    cp: 1.10,
    powerConsumed: 100
  },

  oven: {
    temp: 220,
    flow: 0.20,
    cp: 1.05,
    powerConsumed: 45
  },

  other: {
    temp: 180,
    flow: 0.12,
    cp: 1.05,
    powerConsumed: 15
  }
};


// APPLICATION PROFILES

const applicationProfiles = {
  water: {
    reference: 60,
    efficiency: 0.65,
    emission: 0.202
  },

  preheat: {
    reference: 90,
    efficiency: 0.70,
    emission: 0.202
  },

  steam: {
    reference: 130,
    efficiency: 0.55,
    emission: 0.202
  },

  power: {
    reference: 150,
    efficiency: 0.20,
    emission: 0.716
  },

  unsure: {
    reference: 80,
    efficiency: 0.60,
    emission: 0.202
  }
};


// EQUIPMENT AND APPLICATION ADJUSTMENTS

const combinationAdjustments = {
  furnace: {
    water: {flow:1, efficiency:1},
    preheat: {flow:1, efficiency:1.05},
    steam: {flow:1, efficiency:0.90},
    power: {flow:0.90, efficiency:0.75},
    unsure: {flow:1, efficiency:1}
  },

  boiler: {
    water: {flow:1, efficiency:1},
    preheat: {flow:1, efficiency:1.05},
    steam: {flow:1, efficiency:1.10},
    power: {flow:0.90, efficiency:0.65},
    unsure: {flow:1, efficiency:1}
  },

  compressor: {
    water: {flow:1, efficiency:0.90},
    preheat: {flow:1, efficiency:1},
    steam: {flow:0.70, efficiency:0.65},
    power: {flow:0.80, efficiency:0.50},
    unsure: {flow:1, efficiency:0.85}
  },

  generator: {
    water: {flow:1, efficiency:1},
    preheat: {flow:1, efficiency:1.05},
    steam: {flow:1, efficiency:0.95},
    power: {flow:0.90, efficiency:0.75},
    unsure: {flow:1, efficiency:1}
  },

  oven: {
    water: {flow:1, efficiency:0.90},
    preheat: {flow:1, efficiency:1.10},
    steam: {flow:0.90, efficiency:0.80},
    power: {flow:0.85, efficiency:0.65},
    unsure: {flow:1, efficiency:0.95}
  },

  other: {
    water: {flow:1, efficiency:0.90},
    preheat: {flow:1, efficiency:0.95},
    steam: {flow:0.85, efficiency:0.75},
    power: {flow:0.80, efficiency:0.60},
    unsure: {flow:1, efficiency:0.85}
  }
};


// AUTOMATIC TECHNICAL VALUES

function getAutomaticValues() {
  const equipment = $("machineType").value;
  const application = $("application").value;

  const base = equipmentProfiles[equipment] || equipmentProfiles.other;
  const use = applicationProfiles[application] || applicationProfiles.unsure;

  const adjustment =
    combinationAdjustments[equipment]?.[application] ||
    {flow:1, efficiency:1};

  return {
    temp: base.temp,
    reference: Math.min(use.reference, base.temp - 5),
    flow: base.flow * adjustment.flow,
    cp: base.cp,
    powerConsumed: base.powerConsumed,
    efficiency: Math.min(0.85, use.efficiency * adjustment.efficiency),
    emission: use.emission
  };
}


// UPDATE LOCKED VALUES

function updateLockedValues() {
  const p = getAutomaticValues();

  $("lockedTemp").value = fmt(p.temp, 1);
  $("lockedReference").value = fmt(p.reference, 1);
  $("lockedFlow").value = fmt(p.flow, 3);
  $("lockedCp").value = fmt(p.cp, 3);
  $("lockedEmission").value = fmt(p.emission, 3);
  $("lockedPowerConsumed").value = fmt(p.powerConsumed, 1);
}


// DEMO DATA

function setDemo() {
  $("machineType").value = "furnace";
  $("application").value = "preheat";
  $("hours").value = 8;
  $("energyCost").value = 8;

  calculateRecovery();
}

$("loadDemo").addEventListener("click", () => {
  setDemo();
  scrollToCalculator();
});

$("demoButton").addEventListener("click", setDemo);


// INPUT VALIDATION

function validateInputs() {
  const hours = number("hours");
  const price = number("energyCost");

  if (
    $("hours").value.trim() === "" ||
    !Number.isFinite(hours) ||
    hours <= 0 ||
    hours > 24
  ) {
    return "Operating hours must be greater than 0 and no more than 24.";
  }

  if (
    $("energyCost").value.trim() === "" ||
    !Number.isFinite(price) ||
    price < 0
  ) {
    return "Please enter a valid non-negative energy value.";
  }

  return null;
}

$("heatForm").addEventListener("submit", (event) => {
  event.preventDefault();
  calculateRecovery();
});

$("machineType").addEventListener("change", () => {
  updateLockedValues();
  if (latest) calculateRecovery();
});

$("application").addEventListener("change", () => {
  updateLockedValues();
  if (latest) calculateRecovery();
});


// MAIN RECOVERY CALCULATION

function calculateRecovery() {
  $("errorMsg").textContent = "";

  const error = validateInputs();

  if (error) {
    $("errorMsg").textContent = error;
    return;
  }

  const p = getAutomaticValues();

  const r = {
    type: $("machineType").value,
    typeLabel: $("machineType").selectedOptions[0].text,

    application: $("application").value,
    applicationLabel: $("application").selectedOptions[0].text,

    temp: p.temp,
    reference: p.reference,
    flow: p.flow,
    cp: p.cp,

    efficiency: p.efficiency,
    emission: p.emission,
    powerConsumed: p.powerConsumed,

    hours: number("hours"),
    price: number("energyCost")
  };

  // Available heat rate in kW.
  r.availableHeat =
    r.flow * r.cp * (r.temp - r.reference);

  // Recoverable thermal power.
  r.recoveredPower =
    r.availableHeat * r.efficiency;

  // Recovered energy.
  r.dailyEnergy =
    r.recoveredPower * r.hours;

  r.monthlyEnergy =
    r.dailyEnergy * 30;

  r.yearlyEnergy =
    r.dailyEnergy * 365;

  // Potential financial benefits.
  r.dailySavings =
    r.dailyEnergy * r.price;

  r.monthlySavings =
    r.monthlyEnergy * r.price;

  r.yearlySavings =
    r.yearlyEnergy * r.price;

  // Potential CO2 reduction.
  r.dailyCarbon =
    r.dailyEnergy * r.emission;

  r.yearlyCarbon =
    r.dailyCarbon * 365;

  latest = r;

  displayResults();
}


// TOLERANCE ASSUMPTIONS

const toleranceAssumptions = {
  temperatureC: 5,
  flowFraction: 0.05,
  cpFraction: 0.02,
  efficiencyPoints: 0.05
};


// TOLERANCE CALCULATION

function calculateTolerance(r) {
  const t = toleranceAssumptions;

  // Lower estimate: adverse combination of input variations.
  const lowDeltaT = Math.max(
    0,
    (r.temp - t.temperatureC) -
    (r.reference + t.temperatureC)
  );

  const lowFlow =
    r.flow * (1 - t.flowFraction);

  const lowCp =
    r.cp * (1 - t.cpFraction);

  const lowEfficiency =
    Math.max(0, r.efficiency - t.efficiencyPoints);

  const lowPower =
    lowFlow * lowCp * lowDeltaT * lowEfficiency;


  // Upper estimate: favourable combination of input variations.
  const highDeltaT = Math.max(
    0,
    (r.temp + t.temperatureC) -
    Math.max(0, r.reference - t.temperatureC)
  );

  const highFlow =
    r.flow * (1 + t.flowFraction);

  const highCp =
    r.cp * (1 + t.cpFraction);

  const highEfficiency =
    Math.min(1, r.efficiency + t.efficiencyPoints);

  const highPower =
    highFlow * highCp * highDeltaT * highEfficiency;


  // Daily recovered energy.
  const lowEnergy = lowPower * r.hours;
  const highEnergy = highPower * r.hours;


  const rows = [
    [
      "Power",
      [lowPower, r.recoveredPower, highPower],
      v => `${fmt(v)} kW`
    ],

    [
      "Energy",
      [lowEnergy, r.dailyEnergy, highEnergy],
      v => `${fmt(v)} kWh`
    ],

    [
      "Savings",
      [
        lowEnergy * 30 * r.price,
        r.monthlySavings,
        highEnergy * 30 * r.price
      ],
      v => rupees(v)
    ],

    [
      "Carbon",
      [
        lowEnergy * 365 * r.emission,
        r.yearlyCarbon,
        highEnergy * 365 * r.emission
      ],
      v => `${fmt(v)} kg`
    ]
  ];


  rows.forEach(([name, values, format]) => {
    ["Low", "Mid", "High"].forEach((suffix, i) => {
      const id = `tol${name}${suffix}`;

      if ($(id)) {
        $(id).textContent = format(values[i]);
      }
    });
  });

  $("toleranceEmpty").classList.add("hidden");
  $("toleranceResults").classList.remove("hidden");
}


// DISPLAY RESULTS

function displayResults() {
  const r = latest;

  // Update tolerance results whenever the main calculation changes.
  calculateTolerance(r);

  $("emptyResults").classList.add("hidden");
  $("results").classList.remove("hidden");

  $("rAvailable").textContent =
    `${fmt(r.availableHeat)} kW`;

  $("rPower").textContent =
    `${fmt(r.recoveredPower)} kW`;

  $("rEfficiency").textContent =
    `${fmt(r.efficiency * 100, 1)}%`;

  $("rDaily").textContent =
    `${fmt(r.dailyEnergy)} kWh`;

  $("rMonthly").textContent =
    `${fmt(r.monthlyEnergy)} kWh`;

  $("rMonthlyRs").textContent =
    rupees(r.monthlySavings);

  $("rYearlyRs").textContent =
    rupees(r.yearlySavings);

  $("rCarbon").textContent =
    `${fmt(r.dailyCarbon)} kg`;

  $("rYearCarbon").textContent =
    `${fmt(r.yearlyCarbon)} kg`;

  $("calculationNote").textContent =
    `Equipment: ${r.typeLabel}. Preferred heat use: ${r.applicationLabel}. ` +
    `Estimated waste stream temperature: ${r.temp} °C; reference temperature: ${r.reference} °C; ` +
    `mass flow rate: ${fmt(r.flow,3)} kg/s; specific heat capacity: ${r.cp} kJ/kg·°C; ` +
    `preset equipment power consumption: ${fmt(r.powerConsumed,1)} kW; ` +
    `assumed recovery efficiency: ${(r.efficiency*100).toFixed(1)}%; emissions factor: ${r.emission} kg CO₂/kWh. ` +
    `These are illustrative estimates, not measured plant values. Benefits assume recovered heat displaces purchased energy.`;

  $("dPower").textContent =
    `${fmt(r.recoveredPower)} kW`;

  $("dEnergy").textContent =
    `${fmt(r.dailyEnergy)} kWh`;

  $("dSavings").textContent =
    rupees(r.dailySavings);

  $("dCarbon").textContent =
    `${fmt(r.dailyCarbon)} kg`;

  $("lastUpdated").textContent =
    `Last calculated: ${new Date().toLocaleString("en-IN")} · ${r.typeLabel} · ${r.applicationLabel}`;

  $("dashboardStatus").textContent =
    "Analysis complete";

  $("chartDaily").textContent =
    `${fmt(r.dailyEnergy)} kWh`;

  $("chartMonthly").textContent =
    `${fmt(r.monthlyEnergy)} kWh`;

  generateRecommendations(r);
  drawChart(r.dailyEnergy);
}


// RECOVERY RECOMMENDATIONS

const recommendationCatalog = [
  {
    id: "exchanger",
    name: "Heat exchanger",
    icon: "♨️",
    description: "Transfers heat from the hot exhaust or process stream to a separate water, air or process stream.",
    use: "Hot water, feedwater or process preheating",
    check: "Check stream cleanliness, corrosion, fouling, temperature approach and pressure drop.",
    min: 40,
    max: 1000,
    score: 0
  },

  {
    id: "economizer",
    name: "Economizer / combustion-air preheater",
    icon: "🌡️",
    description: "Uses boiler or furnace exhaust heat to preheat feedwater or incoming combustion air.",
    use: "Boiler feedwater or combustion-air preheating",
    check: "Check flue-gas dew point, corrosion risk, draft and the boiler/furnace operating profile.",
    min: 100,
    max: 1000,
    score: 0
  },

  {
    id: "boiler",
    name: "Waste-heat recovery boiler",
    icon: "💧",
    description: "Uses sufficiently hot exhaust gas to produce steam or hot water for a process that needs it.",
    use: "Steam or hot-water demand",
    check: "Requires suitable high-temperature exhaust, steady heat supply and a nearby steam/hot-water demand.",
    min: 250,
    max: 1000,
    score: 0
  },

  {
    id: "orc",
    name: "Organic Rankine Cycle (ORC)",
    icon: "⚡",
    description: "Can convert suitable medium-temperature waste heat into electricity using an organic working fluid.",
    use: "Electricity generation where a useful heat sink is not available",
    check: "Assess temperature, continuous heat quantity, cooling availability, project cost and vendor performance.",
    min: 90,
    max: 450,
    score: 0
  },

  {
    id: "heatpump",
    name: "Industrial heat pump",
    icon: "♻️",
    description: "Upgrades lower-temperature waste heat to a more useful temperature using additional electrical energy.",
    use: "Low-temperature process heating or hot-water demand",
    check: "Check source and required sink temperatures, electricity use, coefficient of performance and operating hours.",
    min: 20,
    max: 120,
    score: 0
  },

  {
    id: "thermo",
    name: "Thermoelectric generator",
    icon: "🔋",
    description: "Produces electricity directly from a temperature difference; generally best treated as a niche or small-scale option.",
    use: "Small power needs or demonstration applications",
    check: "Usually has relatively low conversion efficiency; compare practical output and cost before selecting.",
    min: 80,
    max: 600,
    score: 0
  }
];


function generateRecommendations(r) {
  const desired = r.application;

  const scored = recommendationCatalog.map(item => {
    let score = 0;

    if (r.temp >= item.min && r.temp <= item.max) {
      score += 3;
    } else if (
      r.temp >= item.min * 0.75 &&
      r.temp <= item.max * 1.2
    ) {
      score += 1;
    }

    if (
      desired === "water" &&
      ["exchanger", "heatpump"].includes(item.id)
    ) score += 3;

    if (
      desired === "preheat" &&
      ["exchanger", "economizer"].includes(item.id)
    ) score += 3;

    if (
      desired === "steam" &&
      ["boiler", "exchanger"].includes(item.id)
    ) score += 3;

    if (
      desired === "power" &&
      ["orc", "thermo"].includes(item.id)
    ) score += 3;

    if (
      desired === "unsure" &&
      ["exchanger", "economizer"].includes(item.id)
    ) score += 1;

    if (r.type === "boiler" && item.id === "economizer") {
      score += 2;
    }

    if (
      ["furnace", "oven"].includes(r.type) &&
      ["exchanger", "economizer", "boiler"].includes(item.id)
    ) {
      score += 1;
    }

    if (r.type === "compressor" && item.id === "heatpump") {
      score += 2;
    }

    if (r.type === "generator" && item.id === "exchanger") {
      score += 1;
    }

    return { ...item, score };

  }).filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score);


  const list = $("recommendationsList");

  list.innerHTML = "";

  $("recommendationIntro").classList.add("hidden");
  list.classList.remove("hidden");


  scored.slice(0, 4).forEach((item, index) => {
    const card = document.createElement("article");

    card.className =
      `panel tech-card ${index === 0 ? "top-match" : ""}`;

    const rank =
      index === 0 ? "BEST PRELIMINARY MATCH" : `OPTION ${index + 1}`;

    const why = item.score >= 6
      ? "Good initial match for the entered temperature, equipment and preferred use."
      : "Potential option; confirm feasibility with site-specific engineering data.";

    card.innerHTML = `
      <div class="rank">${rank}</div>
      <div class="tech-icon">${item.icon}</div>
      <h3>${item.name}</h3>
      <p>${item.description}</p>
      <p class="why"><b>Possible use:</b> ${item.use}</p>
      <p class="check"><b>Before selecting:</b> ${item.check}</p>
      <p class="micro-note">Screening score: ${item.score} · Not a final engineering selection</p>
    `;

    list.appendChild(card);
  });


  if (!scored.length) {
    list.innerHTML = `
      <article class="panel tech-card">
        <h3>More information needed</h3>
        <p>The entered conditions do not clearly match the basic screening ranges in this prototype. Check the temperature and process data, and consult a heat-recovery engineer.</p>
      </article>
    `;
  }
}


// ENERGY PROJECTION CHART

function drawChart(dailyEnergy = 0) {
  const canvas = $("trendChart");
  const rect = canvas.getBoundingClientRect();

  const width = Math.max(280, rect.width);
  const height = 230;

  const dpr = window.devicePixelRatio || 1;

  canvas.width = width * dpr;
  canvas.height = height * dpr;

  const ctx = canvas.getContext("2d");

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);

  const pad = {
    left: 48,
    right: 14,
    top: 18,
    bottom: 34
  };

  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const max = dailyEnergy > 0 ? dailyEnergy * 1.25 : 10;

  ctx.font = "11px DM Sans, Arial";
  ctx.strokeStyle = "#2b3c55";
  ctx.fillStyle = "#9aaac1";
  ctx.lineWidth = 1;

  for (let i = 0; i <= 4; i++) {
    const y = pad.top + plotH * i / 4;

    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
    ctx.stroke();

    ctx.textAlign = "right";
    ctx.fillText(fmt(max * (1 - i / 4), 1), pad.left - 8, y + 4);
  }

  const days = [
    "Day 1",
    "Day 2",
    "Day 3",
    "Day 4",
    "Day 5",
    "Day 6",
    "Day 7"
  ];

  days.forEach((day, i) => {
    const x = pad.left + plotW * (i + 0.5) / 7;

    const barH =
      dailyEnergy > 0 ? (dailyEnergy / max) * plotH : 0;

    if (dailyEnergy > 0) {
      ctx.fillStyle = "#45ddc8";
      ctx.beginPath();

      if (ctx.roundRect) {
        ctx.roundRect(
          x - 13,
          pad.top + plotH - barH,
          26,
          barH,
          5
        );
      } else {
        ctx.rect(
          x - 13,
          pad.top + plotH - barH,
          26,
          barH
        );
      }

      ctx.fill();
    }

    ctx.fillStyle = "#9aaac1";
    ctx.textAlign = "center";
    ctx.fillText(day, x, height - 10);
  });

  if (dailyEnergy === 0) {
    ctx.fillStyle = "#9aaac1";
    ctx.textAlign = "center";
    ctx.fillText(
      "Run an analysis to display the projection",
      width / 2,
      height / 2
    );
  }
}


// RESET

function resetForm() {
  $("heatForm").reset();

  $("toleranceResults").classList.add("hidden");
  $("toleranceEmpty").classList.remove("hidden");

  $("errorMsg").textContent = "";

  latest = null;

  $("results").classList.add("hidden");
  $("emptyResults").classList.remove("hidden");

  $("recommendationsList").classList.add("hidden");
  $("recommendationIntro").classList.remove("hidden");

  ["dPower", "dEnergy", "dCarbon"].forEach(id => {
    $(id).textContent =
      id === "dPower" ? "— kW" :
      id === "dEnergy" ? "— kWh" :
      "— kg";
  });

  $("dSavings").textContent = "₹—";
  $("lastUpdated").textContent = "Run a calculation to populate the dashboard.";
  $("dashboardStatus").textContent = "Awaiting analysis";

  $("chartDaily").textContent = "— kWh";
  $("chartMonthly").textContent = "— kWh";

  updateLockedValues();
  drawChart(0);
}

$("resetButton").addEventListener("click", resetForm);

$("printReport").addEventListener("click", () => window.print());

window.addEventListener("resize", () => {
  drawChart(latest ? latest.dailyEnergy : 0);
});

window.addEventListener("load", () => {
  updateLockedValues();
  drawChart(0);
});