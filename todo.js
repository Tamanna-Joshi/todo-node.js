const fs = require('fs');
const filepath = "./todos.json";
const filepath2 = "./list.txt";


const loadtasks = () => {
    try {
        const dataBuffer = fs.readFileSync(filepath);
        const dataJSON = dataBuffer.toString();
        return JSON.parse(dataJSON);
    } catch (e) {
        return [];
    }  

}
const savetasks = (tasks) => {
    const dataJSON = JSON.stringify(tasks);
    fs.writeFileSync(filepath, dataJSON);
};

const addtasks = (task) => {
    const tasks= loadtasks();
    tasks.push({task});
    savetasks(tasks);
}
const argument = process.argv[3];
const command = process.argv[2];


   const listtasks = () => {
    const tasks = loadtasks();
    if (tasks.length === 0) {
        console.log("No tasks found.");
        fs.writeFileSync(filepath2, "No tasks found.\n");
    } else {
        const allItems = tasks.map((t, i) => `${i + 1}. ${t.task}`).join('\n');
        
        fs.writeFileSync(filepath2, allItems + '\n');
    }
};


const deletetask = (index) => {
    let tasks = loadtasks();
    if (index < 1 || index > tasks.length) {
        console.log("Invalid task number.");
        return;
    }
    tasks.splice(index - 1, 1);
    savetasks(tasks);
    console.log("Task deleted.");
};


if(command === "add") {
    addtasks(argument)
} else if(command === "list") {
    listtasks()
} else if(command === "delete") {
    deletetask(parseInt(argument))
} else {
    console.log("Invalid command")
}