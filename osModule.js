const os = require('os')
 const user = os.userInfo()

 console.log(user)


 const currentOs ={
    name : os.type(),
    release : os.release()

 }
console.log(currentOs)
 console.log(`the name is ${currentOs.name}`)