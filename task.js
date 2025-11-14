const fs = require ('fs')

let treeHeight = parseInt(process.env.Height) || 5 // запуск через переменную окружения Height (HEIGHT=7 node task.js)
let fileDir = './christmasTree.txt'
let christmasTree = ``
let spaces = 0

if (treeHeight == 0) {
    christmasTree += `TTTTT\nTTTTT`
    console.log(christmasTree)
}
else {
    if (treeHeight == 1){
        spaces = 2
        christmasTree += `${' '.repeat(spaces)}W\n`
        christmasTree += `${' '.repeat(spaces)}*\n`
        christmasTree += `TTTTT\nTTTTT`
    }
    else if (treeHeight == 2){
        spaces = 3
        christmasTree += `${' '.repeat(spaces)}W\n`
        christmasTree += `${' '.repeat(spaces)}*\n`
        spaces -= 3
        christmasTree += `${' '.repeat(spaces)}@*****\n`
        christmasTree += `TTTTT\nTTTTT`
    }
    else {
        spaces = treeHeight % 2 == 0 ? (treeHeight * 2 - 2) : (treeHeight * 2 - 1)
        christmasTree += `${' '.repeat(spaces)}W\n`
        christmasTree += `${' '.repeat(spaces)}*\n`
        let even = true
        let numOfStars = 1
        spaces -= 3
        for (let i = 0; i < treeHeight - 1; i++){
            if (even){
                numOfStars += 4
            
               christmasTree += `${' '.repeat(spaces)}@${'*'.repeat(numOfStars)}\n`
               even = false
               if (i == treeHeight - 1){
                    spaces -= 2
                }
                else{spaces -= 2}
               
               
            }
            else {
                numOfStars += 4
                christmasTree += `${' '.repeat(spaces)}${'*'.repeat(numOfStars)}@\n`
                even = true
                if (i == treeHeight - 2){
                    spaces -= 1
                }
                else{spaces -= 1}
                
            }
        }
        let bottonSpaces = numOfStars/2 - 1
        christmasTree += `${' '.repeat(bottonSpaces)}TTTTT\n`
        christmasTree += `${' '.repeat(bottonSpaces)}TTTTT`

    }
    console.log(christmasTree)
    fs.writeFileSync(fileDir, christmasTree) 

}
`
        W
        *
     @*****
   *********@
 @*************
*****************@
      TTTTT
      TTTTT`