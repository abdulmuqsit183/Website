// EQUIPMENT PROFILES
// These are illustrative preset values, not live sensor readings.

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


// TOLERANCE ASSUMPTIONS

const tolerance = {
    temperature: 5,
    flowPercent: 0.05,
    cpPercent: 0.02,
    efficiencyPercentagePoints: 0.05
};


// EQUIPMENT AND APPLICATION COMBINATIONS

const combinationAdjustments = {
    furnace: {
        water: { flow: 1.00, efficiency: 0.65 },
        preheat: { flow: 1.05, efficiency: 0.72 },
        steam: { flow: 0.95, efficiency: 0.55 },
        power: { flow: 0.90, efficiency: 0.20 },
        unsure: { flow: 1.00, efficiency: 0.60 }
    },

    boiler: {
        water: { flow: 1.00, efficiency: 0.70 },
        preheat: { flow: 0.95, efficiency: 0.65 },
        steam: { flow: 1.05, efficiency: 0.75 },
        power: { flow: 0.90, efficiency: 0.20 },
        unsure: { flow: 1.00, efficiency: 0.60 }
    },

    compressor: {
        water: { flow: 1.00, efficiency: 0.55 },
        preheat: { flow: 1.05, efficiency: 0.60 },
        steam: { flow: 0.80, efficiency: 0.35 },
        power: { flow: 0.75, efficiency: 0.15 },
        unsure: { flow: 1.00, efficiency: 0.50 }
    },

    generator: {
        water: { flow: 1.00, efficiency: 0.65 },
        preheat: { flow: 1.05, efficiency: 0.70 },
        steam: { flow: 1.00, efficiency: 0.60 },
        power: { flow: 0.95, efficiency: 0.25 },
        unsure: { flow: 1.00, efficiency: 0.60 }
    },

    oven: {
        water: { flow: 1.00, efficiency: 0.60 },
        preheat: { flow: 1.05, efficiency: 0.70 },
        steam: { flow: 0.90, efficiency: 0.50 },
        power: { flow: 0.80, efficiency: 0.15 },
        unsure: { flow: 1.00, efficiency: 0.55 }
    },

    other: {
        water: { flow: 1.00, efficiency: 0.60 },
        preheat: { flow: 1.00, efficiency: 0.65 },
        steam: { flow: 0.90, efficiency: 0.50 },
        power: { flow: 0.80, efficiency: 0.15 },
        unsure: { flow: 1.00, efficiency: 0.55 }
    }
};


// UPDATE LOCKED PARAMETERS

function updateParameters() {

    const machine = document.getElementById("machineType").value;
    const application = document.getElementById("application").value;

    const equipment = equipmentProfiles[machine];
    const use = applicationProfiles[application];
    const adjustment = combinationAdjustments[machine][application];

    const adjustedFlow = equipment.flow * adjustment.flow;

    document.getElementById("lockedTemp").value = equipment.temp;
    document.getElementById("lockedReference").value = use.reference;
    document.getElementById("lockedFlow").value = adjustedFlow.toFixed(3);
    document.getElementById("lockedCp").value = equipment.cp;
    document.getElementById("lockedEmission").value = use.emission;
    document.getElementById("lockedPowerConsumed").value =
        equipment.powerConsumed;
}


// CALCULATE CENTRAL ESTIMATE

function calculateHeat() {

    const machine = document.getElementById("machineType").value;
    const application = document.getElementById("application").value;

    const equipment = equipmentProfiles[machine];
    const use = applicationProfiles[application];
    const adjustment = combinationAdjustments[machine][application];

    const hours = Number(document.getElementById("hours").value);
    const energyCost = Number(document.getElementById("energyCost").value);

    if (!Number.isFinite(hours) || hours <= 0 || hours > 24) {
        alert("Enter operating hours between 1 and 24.");
        return;
    }

    if (!Number.isFinite(energyCost) || energyCost < 0) {
        alert("Enter a valid energy cost.");
        return;
    }

    const temp = equipment.temp;
    const reference = use.reference;
    const flow = equipment.flow * adjustment.flow;
    const cp = equipment.cp;
    const efficiency = adjustment.efficiency;
    const emission = use.emission;

    updateParameters();

    // Available heat in kW
    const availableHeat = flow * cp * (temp - reference);

    // Recoverable thermal power in kW
    const recoveredPower = availableHeat * efficiency;

    // Energy in kWh
    const dailyEnergy = recoveredPower * hours;
    const monthlyEnergy = dailyEnergy * 30;
    const yearlyEnergy = dailyEnergy * 365;

    // Savings
    const monthlySavings = monthlyEnergy * energyCost;
    const yearlySavings = yearlyEnergy * energyCost;

    // CO2 reduction
    const yearlyCO2 = yearlyEnergy * emission;

    // Display results
    document.getElementById("availableHeat").textContent =
        availableHeat.toFixed(2) + " kW";

    document.getElementById("recoveredPower").textContent =
        recoveredPower.toFixed(2) + " kW";

    document.getElementById("efficiency").textContent =
        (efficiency * 100).toFixed(1) + "%";

    document.getElementById("dailyEnergy").textContent =
        dailyEnergy.toFixed(2) + " kWh";

    document.getElementById("monthlyEnergy").textContent =
        monthlyEnergy.toFixed(2) + " kWh";

    document.getElementById("monthlySavings").textContent =
        "₹" + monthlySavings.toFixed(2);

    document.getElementById("yearlySavings").textContent =
        "₹" + yearlySavings.toFixed(2);

    document.getElementById("yearlyCO2").textContent =
        yearlyCO2.toFixed(2) + " kg";

    // Calculate tolerance ranges
    calculateTolerance({
        temp,
        reference,
        flow,
        cp,
        efficiency,
        hours,
        energyCost,
        emission
    });

    // Recovery recommendations
    showRecommendation(machine, application, temp);

    // Energy projection
    updateChart(dailyEnergy);
}


// TOLERANCE / UNCERTAINTY CALCULATION

function calculateTolerance(data) {

    const {
        temp,
        reference,
        flow,
        cp,
        efficiency,
        hours,
        energyCost,
        emission
    } = data;

    // Lower-side parameter values
    const lowerTemp = temp - tolerance.temperature;
    const higherReference = reference + tolerance.temperature;

    const lowerFlow = flow * (1 - tolerance.flowPercent);
    const lowerCp = cp * (1 - tolerance.cpPercent);

    const lowerEfficiency = Math.max(
        0,
        efficiency - tolerance.efficiencyPercentagePoints
    );

    // Upper-side parameter values
    const higherTemp = temp + tolerance.temperature;
    const lowerReference = Math.max(
        0,
        reference - tolerance.temperature
    );

    const higherFlow = flow * (1 + tolerance.flowPercent);
    const higherCp = cp * (1 + tolerance.cpPercent);

    const higherEfficiency = Math.min(
        1,
        efficiency + tolerance.efficiencyPercentagePoints
    );

    // Conservative lower and upper thermal power
    const lowerAvailableHeat = Math.max(
        0,
        lowerFlow * lowerCp * (lowerTemp - higherReference)
    );

    const upperAvailableHeat = Math.max(
        0,
        higherFlow * higherCp * (higherTemp - lowerReference)
    );

    const lowerPower = lowerAvailableHeat * lowerEfficiency;
    const upperPower = upperAvailableHeat * higherEfficiency;

    // Central estimate
    const centralAvailableHeat = Math.max(
        0,
        flow * cp * (temp - reference)
    );

    const centralPower = centralAvailableHeat * efficiency;

    // Daily energy ranges
    const lowerEnergy = lowerPower * hours;
    const centralEnergy = centralPower * hours;
    const upperEnergy = upperPower * hours;

    // Monthly savings ranges
    const lowerSavings = lowerEnergy * 30 * energyCost;
    const centralSavings = centralEnergy * 30 * energyCost;
    const upperSavings = upperEnergy * 30 * energyCost;

    // Yearly CO2 reduction ranges
    const lowerCO2 = lowerEnergy * 365 * emission;
    const centralCO2 = centralEnergy * 365 * emission;
    const upperCO2 = upperEnergy * 365 * emission;

    // Display power range
    displayRange("lowerPower", lowerPower, " kW");
    displayRange("centralPower", centralPower, " kW");
    displayRange("upperPower", upperPower, " kW");

    // Display energy range
    displayRange("lowerEnergy", lowerEnergy, " kWh");
    displayRange("centralEnergy", centralEnergy, " kWh");
    displayRange("upperEnergy", upperEnergy, " kWh");

    // Display savings range
    displayRange("lowerSavings", lowerSavings, "₹", true);
    displayRange("centralSavings", centralSavings, "₹", true);
    displayRange("upperSavings", upperSavings, "₹", true);

    // Display CO2 range
    displayRange("lowerCO2", lowerCO2, " kg");
    displayRange("centralCO2", centralCO2, " kg");
    displayRange("upperCO2", upperCO2, " kg");
}


// DISPLAY TOLERANCE VALUES

function displayRange(id, value, suffix, currency = false) {

    const element = document.getElementById(id);

    if (currency) {
        element.textContent = suffix + value.toFixed(2);
    } else {
        element.textContent = value.toFixed(2) + suffix;
    }
}


// RECOVERY RECOMMENDATIONS

function showRecommendation(machine, application, temperature) {

    let title = "Heat Exchanger";
    let description = "";

    if (machine === "boiler") {
        title = "Economizer / Waste Heat Recovery Boiler";
        description =
            "An economizer can capture exhaust heat to preheat boiler feedwater. " +
            "A waste heat recovery boiler may be considered where sufficient " +
            "high-temperature exhaust heat is available.";
    }

    else if (machine === "compressor") {
        title = "Air-to-Water Heat Recovery";
        description =
            "An air-to-water heat exchanger can recover compressor heat " +
            "for water heating or other low-temperature processes.";
    }

    else if (application === "power" && temperature >= 150) {
        title = "Organic Rankine Cycle (ORC)";
        description =
            "An ORC system may be evaluated for converting suitable waste " +
            "heat into electricity. Actual feasibility depends on heat " +
            "quantity, temperature and system economics.";
    }

    else if (application === "preheat") {
        title = "Air Preheater";
        description =
            "An air preheater can transfer exhaust heat to incoming " +
            "combustion or process air, reducing additional heating demand.";
    }

    else if (application === "water") {
        title = "Heat Exchanger";
        description =
            "A heat exchanger can transfer recovered waste heat to water " +
            "for process heating or other suitable uses.";
    }

    else if (application === "steam") {
        title = "Waste Heat Recovery Boiler";
        description =
            "A waste heat recovery boiler may generate steam using suitable " +
            "high-temperature exhaust heat.";
    }

    else {
        title = "Industrial Heat Recovery System";
        description =
            "A suitable heat exchanger should be evaluated based on exhaust " +
            "temperature, flow rate, process demand and operating conditions.";
    }

    document.getElementById("recommendationTitle").textContent = title;
    document.getElementById("recommendationText").textContent = description;
}


// ENERGY PROJECTION CHART

let energyChart;

function updateChart(dailyEnergy) {

    const labels = [
        "Day 1",
        "Day 2",
        "Day 3",
        "Day 4",
        "Day 5",
        "Day 6",
        "Day 7"
    ];

    const values = labels.map(() => dailyEnergy);

    const canvas = document.getElementById("energyChart");

    if (!canvas) return;

    if (energyChart) {
        energyChart.destroy();
    }

    energyChart = new Chart(canvas, {
        type: "line",

        data: {
            labels: labels,

            datasets: [{
                label: "Estimated Recovered Energy (kWh)",
                data: values,
                borderWidth: 3,
                tension: 0.35,
                fill: false
            }]
        },

        options: {
            responsive: true,

            plugins: {
                legend: {
                    labels: {
                        color: "#edf5ff"
                    }
                }
            },

            scales: {
                x: {
                    ticks: {
                        color: "#a8bdd1"
                    },
                    grid: {
                        color: "#29435b"
                    }
                },

                y: {
                    beginAtZero: true,
                    ticks: {
                        color: "#a8bdd1"
                    },
                    grid: {
                        color: "#29435b"
                    }
                }
            }
        }
    });
}


// AUTOMATIC UPDATES

document.getElementById("machineType").addEventListener(
    "change",
    calculateHeat
);

document.getElementById("application").addEventListener(
    "change",
    calculateHeat
);

document.getElementById("hours").addEventListener(
    "input",
    calculateHeat
);

document.getElementById("energyCost").addEventListener(
    "input",
    calculateHeat
);


// INITIAL CALCULATION

calculateHeat();