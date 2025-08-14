const file = require('path')
console.log(file.sep)








const fileJoin = file.join('/filePath','subfile','test.txt')
console.log(fileJoin)







const base = file.basename(fileJoin)
console.log(base)




const absolute = file.resolve(__dirname,'filePath','subfile,test.txt')
console.log(absolute)