
function Name(){
    let name = prompt ("Enter your name")
    console.log(name);
}

function romveName(){
    let frut = ["banaa","apple" , "mango"]
        let newfrut = prompt ("Enter frut name to remove")
        if(frut !== null && frut!== ""){
        frut.pop(newfrut);
        console.log(frut);    
        }
} 


let fruts =  ["apple", "banana", "orange"];
function display (){
    let display = document.getElementById("displayValue");
    let fruts =  ["apple", "banana", "orange"];
    display.innerText = fruts.join(",")
    let i = 0;
    for( i = 0; i<length; i= i++){
        if(fruts[1]% 2=== 0){
            console.log(fruts[i]+ 'is even')
        }
    }
}

function AddfrutsName() {
    let fruts = ["Apple", "Banana", "Orange"];
    let newfruts = prompt (" enter fruts name")
    if(fruts !== null && fruts !== ""){
        fruts.push(newfruts)
        console.log(fruts)
    }
}
