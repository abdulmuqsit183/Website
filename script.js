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


// NAVIGATION

function scrollToCalculator() {
  $("calculator").scrollIntoView({
    behavior: "smooth"
  });
}

$("navStart").addEventListener("click", scrollToCalculator);
$("heroStart").addEventListener("click", scrollToCalculator);


// AUTOMATIC EQUIPMENT PARAMETERS

const equipmentProfiles = {

  furnace: {
    temp: 300,
    reference: 120,
    flow: 0.50,
    cp: 1.10,
    efficiency: 60,
    emission: 0.716
  },

  boiler: {
    temp: 220,
    reference: 90,
    flow: 0.35,
    cp: 1.10,
    efficiency: 65,
    emission: 0.716
  },

  compressor: {
    temp: 90,
    reference: 35,
    flow: 0.25,
    cp: 1.005,
    efficiency: 45,
    emission: 0.716
  },

  generator: {
    temp: 350,
    reference: 120,
    flow: 0.18,
    cp: 1.10,
    efficiency: 55,
    emission: 0.716
  },

  oven: {
    temp: 220,
    reference: 80,
    flow: 0.20,
    cp: 1.05,
    efficiency: 55,
    emission: 0.716
  },

  other: {
    temp: 180,
    reference: 30,
    flow: 0.12,
    cp: 1.05,
    efficiency: 50,
    emission: 0.716
  }

};


// GET AUTOMATIC VALUES

function getAutomaticValues() {

  return equipmentProfiles[$("machineType").value] ||
    equipmentProfiles.other;

}


// DEMO DATA

function setDemo() {

  $("machineType").value = "furnace";

  $("application").value = "unsure";

  $("hours").value = 8;

  $("energyCost").value = 8;

  calculateRecovery();

}

$("loadDemo").addEventListener("click", () => {

  setDemo();

  scrollToCalculator();

});

$("demoButton").addEventListener("click", setDemo);


// AUTOMATIC RECALCULATION WHEN EQUIPMENT CHANGES

$("machineType").addEventListener("change", () => {

  if (latest) {

    calculateRecovery();

  }

});


// VALIDATION

function validateInputs() {

  const ids = ["hours", "energyCost"];

  const values = Object.fromEntries(
    ids.map(id => [id, number(id)])
  );

  if (
    ids.some(id =>
      $(id).value.trim() === "" ||
      !Number.isFinite(values[id])
    )
  ) {

    return "Please enter valid numbers in every field.";

  }

  if (values.hours <= 0 || values.hours > 24) {

    return "Operating hours must be greater than 0 and no more than 24.";

  }

  if (values.energyCost < 0) {

    return "Energy value cannot be negative.";

  }

  return null;

}


// FORM SUBMISSION

$("heatForm").addEventListener("submit", (event) => {

  event.preventDefault();

  calculateRecovery();

});


// MAIN CALCULATION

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

    temp: p.temp,

    reference: p.reference,

    flow: p.flow,

    cp: p.cp,

    efficiency: p.efficiency / 100,

    hours: number("hours"),

    price: number("energyCost"),

    emission: p.emission

  };


  // AVAILABLE HEAT RATE (kW)

  r.availableHeat =
    r.flow * r.cp * (r.temp - r.reference);


  // RECOVERABLE THERMAL POWER

  r.recoveredPower =
    r.availableHeat * r.efficiency;


  // ENERGY CALCULATIONS

  r.dailyEnergy =
    r.recoveredPower * r.hours;

  r.monthlyEnergy =
    r.dailyEnergy * 30;

  r.yearlyEnergy =
    r.dailyEnergy * 365;


  // COST SAVINGS

  r.dailySavings =
    r.dailyEnergy * r.price;

  r.monthlySavings =
    r.monthlyEnergy * r.price;

  r.yearlySavings =
    r.yearlyEnergy * r.price;


  // CARBON EMISSIONS

  r.dailyCarbon =
    r.dailyEnergy * r.emission;

  r.yearlyCarbon =
    r.dailyCarbon * 365;


  latest = r;

  displayResults();

}


// DISPLAY RESULTS

function displayResults() {

  const r = latest;

  $("emptyResults").classList.add("hidden");

  $("results").classList.remove("hidden");


  $("rAvailable").textContent =
    `${fmt(r.availableHeat)} kW`;

  $("rPower").textContent =
    `${fmt(r.recoveredPower)} kW`;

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


  // AUTOMATIC TECHNICAL DETAILS

  $("calculationNote").textContent =

    `Automatic estimates for ${r.typeLabel}: ` +

    `waste stream temperature ${r.temp} °C; ` +

    `useful outlet/reference temperature ${r.reference} °C; ` +

    `mass flow rate ${r.flow} kg/s; ` +

    `specific heat capacity ${r.cp} kJ/kg·°C; ` +

    `estimated recovery efficiency ${(r.efficiency * 100).toFixed(1)}%; ` +

    `electricity emissions factor ${r.emission} kg CO₂/kWh. ` +

    `Estimated available heat rate: ${fmt(r.availableHeat)} kW; ` +

    `recoverable thermal power: ${fmt(r.recoveredPower)} kW. ` +

    `These are illustrative equipment-profile assumptions, not measured plant values.`;


  // DASHBOARD

  $("dPower").textContent =
    `${fmt(r.recoveredPower)} kW`;

  $("dEnergy").textContent =
    `${fmt(r.dailyEnergy)} kWh`;

  $("dSavings").textContent =
    rupees(r.dailySavings);

  $("dCarbon").textContent =
    `${fmt(r.dailyCarbon)} kg`;


  $("lastUpdated").textContent =
    `Last calculated: ${new Date().toLocaleString("en-IN")} · ${r.typeLabel}`;

  $("dashboardStatus").textContent =
    "Analysis complete";


  // CHART SUMMARY

  $("chartDaily").textContent =
    `${fmt(r.dailyEnergy)} kWh`;

  $("chartMonthly").textContent =
    `${fmt(r.monthlyEnergy)} kWh`;


  // OTHER FEATURES

  generateRecommendations(r);

  drawChart(r.dailyEnergy);

}


// RECOVERY RECOMMENDATIONS

const recommendationCatalog = [

  {
    id: "exchanger",
    name: "Heat exchanger",
    icon: "♨️",

    description:
      "Transfers heat from the hot exhaust or process stream to a separate water, air or process stream.",

    use:
      "Hot water, feedwater or process preheating",

    check:
      "Check stream cleanliness, corrosion, fouling, temperature approach and pressure drop.",

    min: 40,
    max: 1000
  },

  {
    id: "economizer",
    name: "Economizer / combustion-air preheater",
    icon: "🌡️",

    description:
      "Uses boiler or furnace exhaust heat to preheat feedwater or incoming combustion air.",

    use:
      "Boiler feedwater or combustion-air preheating",

    check:
      "Check flue-gas dew point, corrosion risk, draft and the boiler/furnace operating profile.",

    min: 100,
    max: 1000
  },

  {
    id: "boiler",
    name: "Waste-heat recovery boiler",
    icon: "💧",

    description:
      "Uses sufficiently hot exhaust gas to produce steam or hot water for a process that needs it.",

    use:
      "Steam or hot-water demand",

    check:
      "Requires suitable high-temperature exhaust, steady heat supply and a nearby steam/hot-water demand.",

    min: 250,
    max: 1000
  },

  {
    id: "orc",
    name: "Organic Rankine Cycle (ORC)",
    icon: "⚡",

    description:
      "Can convert suitable medium-temperature waste heat into electricity using an organic working fluid.",

    use:
      "Electricity generation where a useful heat sink is not available",

    check:
      "Assess temperature, continuous heat quantity, cooling availability, project cost and vendor performance.",

    min: 90,
    max: 450
  },

  {
    id: "heatpump",
    name: "Industrial heat pump",
    icon: "♻️",

    description:
      "Upgrades lower-temperature waste heat to a more useful temperature using additional electrical energy.",

    use:
      "Low-temperature process heating or hot-water demand",

    check:
      "Check source and required sink temperatures, electricity use, coefficient of performance and operating hours.",

    min: 20,
    max: 120
  },

  {
    id: "thermo",
    name: "Thermoelectric generator",
    icon: "🔋",

    description:
      "Produces electricity directly from a temperature difference; generally best treated as a niche or small-scale option.",

    use:
      "Small power needs or demonstration applications",

    check:
      "Usually has relatively low conversion efficiency; compare practical output and cost before selecting.",

    min: 80,
    max: 600
  }

];


// GENERATE RECOMMENDATIONS

function generateRecommendations(r) {

  const desired = r.application;

  const scored = recommendationCatalog

    .map(item => {

      let score = 0;


      // TEMPERATURE MATCHING

      if (r.temp >= item.min && r.temp <= item.max) {

        score += 3;

      } else if (
        r.temp >= item.min * 0.75 &&
        r.temp <= item.max * 1.2
      ) {

        score += 1;

      }


      // APPLICATION MATCHING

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


      // EQUIPMENT MATCHING

      if (
        r.type === "boiler" &&
        item.id === "economizer"
      ) score += 2;


      if (
        ["furnace", "oven"].includes(r.type) &&
        ["exchanger", "economizer", "boiler"].includes(item.id)
      ) score += 1;


      if (
        r.type === "compressor" &&
        item.id === "heatpump"
      ) score += 2;


      if (
        r.type === "generator" &&
        item.id === "exchanger"
      ) score += 1;


      return {
        ...item,
        score
      };

    })

    .filter(item => item.score > 0)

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
      index === 0
        ? "BEST PRELIMINARY MATCH"
        : `OPTION ${index + 1}`;


    card.innerHTML = `

      <div class="rank">${rank}</div>

      <div class="tech-icon">${item.icon}</div>

      <h3>${item.name}</h3>

      <p>${item.description}</p>

      <p class="why">
        <b>Possible use:</b> ${item.use}
      </p>

      <p class="check">
        <b>Before selecting:</b> ${item.check}
      </p>

      <p class="micro-note">
        Screening score: ${item.score} · Not a final engineering selection
      </p>

    `;

    list.appendChild(card);

  });


  if (!scored.length) {

    list.innerHTML = `

      <article class="panel tech-card">

        <h3>More information needed</h3>

        <p>
          The entered conditions do not clearly match the basic
          screening ranges in this prototype. Check the temperature
          and process data, and consult a heat-recovery engineer.
        </p>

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


  const plotW =
    width - pad.left - pad.right;

  const plotH =
    height - pad.top - pad.bottom;


  const max =
    dailyEnergy > 0
      ? dailyEnergy * 1.25
      : 10;


  ctx.font = "11px DM Sans, Arial";

  ctx.strokeStyle = "#2b3c55";

  ctx.fillStyle = "#9aaac1";

  ctx.lineWidth = 1;


  // GRID LINES

  for (let i = 0; i <= 4; i++) {

    const y =
      pad.top + plotH * i / 4;

    ctx.beginPath();

    ctx.moveTo(pad.left, y);

    ctx.lineTo(width - pad.right, y);

    ctx.stroke();


    ctx.textAlign = "right";

    ctx.fillText(
      fmt(max * (1 - i / 4), 1),
      pad.left - 8,
      y + 4
    );

  }


  // DAYS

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

    const x =
      pad.left + plotW * (i + 0.5) / 7;


    const barH =
      dailyEnergy > 0
        ? (dailyEnergy / max) * plotH
        : 0;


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

    ctx.fillText(
      day,
      x,
      height - 10
    );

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


// RESET FORM

function resetForm() {

  $("heatForm").reset();

  $("errorMsg").textContent = "";

  latest = null;


  $("results").classList.add("hidden");

  $("emptyResults").classList.remove("hidden");


  $("recommendationsList").classList.add("hidden");

  $("recommendationIntro").classList.remove("hidden");


  $("dPower").textContent = "— kW";

  $("dEnergy").textContent = "— kWh";

  $("dCarbon").textContent = "— kg";

  $("dSavings").textContent = "₹—";


  $("lastUpdated").textContent =
    "Run a calculation to populate the dashboard.";

  $("dashboardStatus").textContent =
    "Awaiting analysis";


  $("chartDaily").textContent = "— kWh";

  $("chartMonthly").textContent = "— kWh";


  drawChart(0);

}

$("resetButton").addEventListener("click", resetForm);


// PRINT REPORT

$("printReport").addEventListener("click", () => {

  window.print();

});


// RESIZE CHART

window.addEventListener("resize", () => {

  drawChart(latest ? latest.dailyEnergy : 0);

});


// INITIALIZE

window.addEventListener("load", () => {

  drawChart(0);

});