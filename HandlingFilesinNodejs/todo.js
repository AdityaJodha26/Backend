const fs = require("fs")  ; 
const filePath = "./todo.json" ; 
console.log("hello from node ") 

const loadtask = ()=> {
    try{
        const dataBuffer = fs.readFileSync(filePath) ;
        const dataJson = dataBuffer.toString() ; 
        
        return JSON.parse(dataJson) ;
        

    }
    catch(error){
        return []

    }
}
const listtask = ()=>{
    const tasks = loadtask() ; 
    if(tasks.length === 0 ){
        console.log("no task found"); 
    }
    tasks.forEach((task , index) => {
        console.log(
        `${index+1} : ${task.task}` 
        )
        
    });
}
const saveTask = (tasks)=>{
    const dataJSON = JSON.stringify(tasks) ; 
    fs.writeFileSync(filePath , dataJSON) ;
}
const addtask = (task)=>{
    const tasks = loadtask() ;
    tasks.push({task}) ; 
    saveTask(tasks) ; 

}
const removetask = (index)=>{
    const tasks = loadtask() ; 
    if(index < 0 && index >= tasks.length){
        console.log("task not found") ; 
        return  ; 
    }
    tasks.splice(index , 1 ) ; 
    saveTask(tasks) ;
}

const command = process.argv[2] ; 
const argument = process.argv[3] ;

if (command === "add"){
    addtask(argument)
}
else if(command === "list"){
    listtask()

}else if(command === "remove"){
    removetask(parseInt(argument)) 

}else{
    console.log("command not found") ; 
}


