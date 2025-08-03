// Starter data
const settings = {
  darkMode: true,
  notifications: false,
  autoSave: true,
  spellCheck: false,
  grammarCheck: true
};

// Start coding here...
// Task 1
const enabledSettingsList = Object.entries(settings)
  .filter(([_, value]) => value === true)
  .map(([key, value]) => `${key}: ${value}`);

// Display Task 1 output
document.getElementById("enabledList").innerHTML = enabledSettingsList.join("<br>");

// Task 2: Count how many settings are set to true
const enabledCount = enabledSettingsList.length;
document.getElementById("enabledCount").textContent = `Enabled count: ${enabledCount}`;

// Task 3: Convert settings to an array using Object.entries() and filter based on values
const filteredEntries = Object.entries(settings).filter(([_, value]) => value === true);

// Task 4: Rebuild the filtered settings object using Object.fromEntries()
const filteredObject = Object.fromEntries(filteredEntries);

// Display filtered object (as JSON)
document.getElementById("filteredObject").textContent = JSON.stringify(filteredObject, null, 2);