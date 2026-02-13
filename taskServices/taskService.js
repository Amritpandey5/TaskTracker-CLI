const { default: chalk } = require('chalk');
const fs = require('fs');
const {v4: uuidv4 } = require('uuid');
const FILE_PATH = './task.json';
const log = console.log;

 function getAllTasks() {
    try {
        if(!fs.existsSync(FILE_PATH)){
            return [];
        }
        const data = fs.readFileSync(FILE_PATH, 'utf-8');
        if(!data)return [];
        return JSON.parse(data);
    } catch (error) {
        return [];
    }

}

function saveTask(task) {
    fs.writeFileSync(FILE_PATH,JSON.stringify(task,null,2))
}

function createTask(title,descrption){
    const tasks = getAllTasks();
    const newTask = {
        id:uuidv4(),
        title,
        descrption,
        completed:false,
        createdAt : new Date()
    }
    // console.log(tasks);
    tasks.push(newTask);
    saveTask(tasks)
}

function listAllTask(){
    const allTasks = getAllTasks()
    allTasks.map(t => {
        log(chalk.cyanBright(t.descrption) + " -----> " + (t.completed ? chalk.green('Done!') : chalk.red('Pending!')));
    })
    
}

function markDone(id,status){
    const tasks = getAllTasks();
    const task =    tasks.find(t => t.id === id);
    if(!task){
        return {
            success:false,
            msg:'INvalid TaskId'
        }
    }
    task.completed = status;
    saveTask(tasks)
    return {
        success:true,
        msg:'Todo status updated'
    }
}

function deleteTask(id){
    const tasks = getAllTasks();
    const updatedtasks = tasks.filter(t => t.id !== id);
    saveTask(updatedtasks)
    return {
        success:true,
        msg:'Task Deleted !'
    }

}

module.exports = {
    getAllTasks,deleteTask,markDone,listAllTask,createTask,saveTask
}