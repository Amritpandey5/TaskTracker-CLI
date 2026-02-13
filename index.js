const { program } = require('commander')
const { createTask, markDone, listAllTask, deleteTask } = require('./taskServices/taskService');
const { parse } = require('uuid');
const { default: chalk } = require('chalk');
const log = console.log;
program
  .command('create <title> <description>')
  .description('create a new task')
  .action((title, description) => {
    log(chalk.green('-------------------------------------')+ chalk.blue('CREATING NEW TASK') + chalk.green(' --------------------------------------------') + chalk.red('!'));
    createTask(title, description)
    console.log('-------------------------------------- NEW TASK CREATED ---------------------------------------------');
  });

program
  .command('mark <id> <status>')
  .description('Mark Done or not done')
  .action((id, status) => {
    if (status !== 'true' && status !== 'false') {
      console.log('Status must be true or false');
      return;
    }
    const booleanStatus = status === 'true'
    const markedTask = markDone(id, booleanStatus);
    log(markedTask.success ? chalk.green(markedTask.msg) : chalk.red(markedTask.msg));
    
  });

program
  .command('list')
  .description('List all the tasks')
  .action(()=>{
    log(chalk.green('--------------------------- ') + chalk.blue(' LIST OF ALL TASK') + chalk.green ('-------------------------------------------') + chalk.red('!'));
    listAllTask();
    console.log(chalk.green('--------------------------- ') + chalk.blue(' ENG OF LIST') + chalk.green (' -------------------------------------------') + chalk.red('!'));
  });

program
  .command('delete <id>')
  .description('Delete the task')
  .action((id)=>{
    log(chalk.redBright('---------------------------') + chalk.red('DELETING THE TASK')  + chalk.red(' -------------------------------------------'));
    const deleted = deleteTask(id);
    log(chalk.red(deleted.msg))
    console.log(chalk.greenBright('---------------------------') + chalk.greenBright('TASK DELETED')  + chalk.greenBright(' -------------------------------------------'));
  })

program.parse(process.argv);
























































































// const args = process.argv
// const myArgs = args.slice(2)
// // Gets the options eg. word that starts with '-'
// const options = myArgs.filter((a) => a.startsWith(`-`))
// const values = myArgs.filter((a) => !a.startsWith('-'))

// let result = ''

// const renderValues = (operator, total) => {
//   return `\n|  ${values.join(` ${operator} `)} = ${total}`
// }

// const calculate = (operator, func) => {
//   if (values && values.length > 0) {
//     const t = values.reduce(func)
//     return renderValues(operator, t)
//   }
//   return ''
// }

// const calculateFactorial = () => {
//   if (values && values.length > 0) {
//     let base = Number(values[0])
//     let t = base
//     for (let i = base - 1; i < base && i >= 1; i--) {
//       t *= i
//     }
//     return `\n!${base} = ${t}`
//   }
//   return ''
// }

// options.map((o) => {
//   switch (o) {
//     case '-sum':
//       result += calculate('+', (p, v) => Number(p) + Number(v))
//       break

//     case '-mul':
//       result += calculate('*', (p, v) => Number(p) * Number(v))
//       break

//     case '-div':
//       result += calculate('/', (p, v) => Number(p) / Number(v))
//       break

//     case '-sub':
//       result += calculate('-', (p, v) => Number(p) - Number(v))
//       break

//     case '-fac':
//       result += calculateFactorial()
//       break

//     default:
//       break
//   }
// })

// console.log('------------------------------', result, '\n------------------------------')