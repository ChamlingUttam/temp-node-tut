// fs for sync func
// const {readFileSync,writeFileSync} = require('fs')

// const firstFile = readFileSync('./filePath/subfile/test.txt','utf-8')
// console.log(firstFile)

// writeFileSync('./filePath/first.txt',`this is new txt created default by node module called fs inBuilt module `)
















//for async func


const {readFile,writeFile} = require('fs')
const { console } = require('inspector')

readFile('./filePath/subfile/test.txt','utf-8',(err,result)=>{
    if(err){
        console.log(err)
        return
    }
    const result1 = result
    console.log(result1)

    readFile('./filePath/second.txt','utf-8',(err,result)=>{
        if(err){
            console.log(err)
            return
        }
        const result2 = result
        console.log(result2)
    })

})

writeFile('./filePath/asynFirst.txt',`this is a a new asyn function file `,(err,result)=>{
    if(err){
        console.log(err)
        return
    }
    const result3 = result
    console.log(result3)

})