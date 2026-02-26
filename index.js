const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());


// ---------------- DATA ----------------
let states = [
  { id: 1, name: "Andhra Pradesh", population: 49386799, literacyRate: 67.02, annualBudget: 279279, gdp: 14000000 },
  { id: 2, name: "Arunachal Pradesh", population: 1383727, literacyRate: 65.38, annualBudget: 28000, gdp: 300000 },
  { id: 3, name: "Assam", population: 31205576, literacyRate: 72.19, annualBudget: 122000, gdp: 4500000 },
  { id: 4, name: "Bihar", population: 104099452, literacyRate: 61.80, annualBudget: 261885, gdp: 6500000 },
  { id: 5, name: "Chhattisgarh", population: 25545198, literacyRate: 70.28, annualBudget: 121500, gdp: 4000000 },
  { id: 6, name: "Goa", population: 1458545, literacyRate: 88.70, annualBudget: 25000, gdp: 800000 },
  { id: 7, name: "Gujarat", population: 63872399, literacyRate: 78.03, annualBudget: 243965, gdp: 21000000 },
  { id: 8, name: "Haryana", population: 25351462, literacyRate: 75.55, annualBudget: 180000, gdp: 9000000 }
];


// ================= GET ROUTES =================

// 1) All states
app.get("/states", (req, res) => {
  res.status(200).json(states);
});

// 2) State by ID
app.get("/states/highest-gdp", (req, res) => {
  const highest = states.reduce((max, s) =>
    s.gdp > max.gdp ? s : max
  );
  res.status(200).json(highest);
});

// 3) Highest GDP


app.get("/states/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const state = states.find(s => s.id === id);

  if (!state) return res.status(404).json({ message: "State not found" });

  res.status(200).json(state);
});


// ================= POST =================

// 4) Add new state
app.post("/states", (req, res) => {
  const newId = states.length ? states[states.length - 1].id + 1 : 1;

  const newState = {
    id: newId,
    name: req.body.name,
    population: req.body.population,
    literacyRate: req.body.literacyRate,
    annualBudget: req.body.annualBudget,
    gdp: req.body.gdp
  };

  states.push(newState);
  res.status(201).json(newState);
});


// ================= PUT =================

// 5) Replace full state
app.put("/states/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = states.findIndex(s => s.id === id);

  if (index === -1) return res.status(404).json({ message: "State not found" });

  states[index] = {
    id: id,
    name: req.body.name,
    population: req.body.population,
    literacyRate: req.body.literacyRate,
    annualBudget: req.body.annualBudget,
    gdp: req.body.gdp
  };

  res.status(200).json(states[index]);
});

// 6) Update budget
app.put("/states/:id/budget", (req, res) => {
  const id = parseInt(req.params.id);
  const state = states.find(s => s.id === id);

  if (!state) return res.status(404).json({ message: "State not found" });

  state.annualBudget = req.body.annualBudget;
  res.status(200).json(state);
});

// 7) Update population
app.put("/states/:id/population", (req, res) => {
  const id = parseInt(req.params.id);
  const state = states.find(s => s.id === id);

  if (!state) return res.status(404).json({ message: "State not found" });

  state.population = req.body.population;
  res.status(200).json(state);
});


// ================= PATCH =================

// 8) Update literacy
app.patch("/states/:id/literacy", (req, res) => {
  const id = parseInt(req.params.id);
  const state = states.find(s => s.id === id);

  if (!state) return res.status(404).json({ message: "State not found" });

  state.literacyRate = req.body.literacyRate;
  res.status(200).json(state);
});

// 9) Update GDP
app.patch("/states/:id/gdp", (req, res) => {
  const id = parseInt(req.params.id);
  const state = states.find(s => s.id === id);

  if (!state) return res.status(404).json({ message: "State not found" });

  state.gdp = req.body.gdp;
  res.status(200).json(state);
});

// 10) Partial update
app.patch("/states/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const state = states.find(s => s.id === id);

  if (!state) return res.status(404).json({ message: "State not found" });

  Object.assign(state, req.body);
  res.status(200).json(state);
});


// ================= DELETE =================

// 11) Delete by ID
app.delete("/states/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = states.findIndex(s => s.id === id);

  if (index === -1) return res.status(404).json({ message: "State not found" });

  states.splice(index, 1);
  res.status(204).send();
});

// 12) Delete by name
app.delete("/states/name/:stateName", (req, res) => {
  const name = req.params.stateName.toLowerCase();

  const initialLength = states.length;
  states = states.filter(s => s.name.toLowerCase() !== name);

  if (states.length === initialLength)
    return res.status(404).json({ message: "State not found" });

  res.status(204).send();
});

// 13) Delete low literacy
app.delete("/states/low-literacy/:percentage", (req, res) => {
  const percent = parseFloat(req.params.percentage);

  const before = states.length;
  states = states.filter(s => s.literacyRate >= percent);
  const deleted = before - states.length;

  res.status(200).json({ deletedCount: deleted });
});


// SERVER
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));