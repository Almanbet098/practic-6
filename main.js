
let num = prompt('Введите число!', '')

let i = 0

while(i < num){
    if(num <= 500){
    document.write('<img src="https://upload.wikimedia.org/wikipedia/en/thumb/5/56/Real_Madrid_CF.svg/960px-Real_Madrid_CF.svg.png" alt="" class="box">')
    i++  
    }else if(num > 500) {
        document.write('<h1 class="text">Слишком много</h1>')
        break
    }
}