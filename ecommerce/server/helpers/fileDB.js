// Simple file-based database helper
// Reads and writes JSON files to simulate a database

const fs = require("fs");
const path = require("path");

const dbPath = path.join(__dirname, "../db");

// Read data from a JSON file
function readDB(filename) {
  const filePath = path.join(dbPath, `${filename}.json`);
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
}

// Write data to a JSON file
function writeDB(filename, data) {
  const filePath = path.join(dbPath, `${filename}.json`);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

module.exports = { readDB, writeDB };
