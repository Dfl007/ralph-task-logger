const fs = require("fs");
const path = require("path");

const args = process.argv.slice(2);
const command = args[0];
const taskText = args.slice(1).join(" ").trim();
const tasksFilePath = path.join(__dirname, "tasks.json");

let tasks = [];

if (fs.existsSync(tasksFilePath)) {
  const fileContent = fs.readFileSync(tasksFilePath, "utf8").trim();
  tasks = fileContent ? JSON.parse(fileContent) : [];
}

if (command === "add") {
  if (!taskText) {
    console.log('Gebruik: node app.js add "Taak beschrijving"');
    process.exit(1);
  }

  tasks.push({
    id: Date.now(),
    text: taskText,
  });

  fs.writeFileSync(tasksFilePath, JSON.stringify(tasks, null, 2), "utf8");
  console.log("Taak opgeslagen in tasks.json.");
} else if (command === "list") {
  if (tasks.length === 0) {
    console.log("Geen taken gevonden.");
    process.exit(0);
  }

  tasks.forEach((task) => {
    console.log(`${task.id}: ${task.text}`);
  });
} else {
  console.log('Gebruik: node app.js add "Taak beschrijving" of node app.js list');
  process.exit(1);
}
