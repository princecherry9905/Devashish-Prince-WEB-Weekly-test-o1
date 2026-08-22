const { error } = require("console");
const fs = require("fs")

const log = (message) =>{
    const timestamp = new Date().toISOString();

    fs.appendFile(
        "logs.txt",
        `[${timestamp}] ${message}\n`,
        error =>{
            if(error){
                console.error("unable to write log",error)
            }
        }
    );
};

module.exports = log;