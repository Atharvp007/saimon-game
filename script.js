let gameseq=[];
let userseq=[];

let level=0;

let highscore=0;
let started=false;
let h2=document.querySelector("h2");

let btns=["yellow","red","purple","green"]

document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game is started!");
        started=true;
    }
    levelup();
})

function gameflash(btn){
    btn.classList.add("gameflash");
    setTimeout(function()  {
        btn.classList.remove("gameflash");
        
    }, 250);
}
function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function()  {
        btn.classList.remove("userflash");
        
    }, 250);
}


function levelup(){
    userseq=[];
    level++;
   
    
    h2.innerHTML=`level ${level} `;
    //choosing random button
    let randidx= Math.floor(Math.random()*3);
    let randcolor=btns[randidx];
    let randbtn=document.querySelector(`.${randcolor}`);
   // console.log(randidx);
       
    
   // console.log(randcolor);
    //console.log(randbtn);
    
    gameseq.push(randcolor);
    gameflash(randbtn);
    console.log(gameseq);
}

function checkans(idx){
    //console.log("current level:",level);
   
    if(gameseq[idx]==userseq[idx]){
        if(userseq.length==gameseq.length){
            setTimeout(levelup,1000);
            highscore = Math.max(highscore, level);
        }
      
    }
    else{
        
        
        h2.innerHTML=`Game Over! Your Score Was <b>${level-1}</b> <br> Press Any Key To start Again<br><b>Highest score:${highscore}<b>`
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";

        },150);
        reset();
    }
}

function btnpress(){
    let btn=this;
    userflash(btn);
    usercolor=btn.getAttribute("id");
    userseq.push(usercolor);
    
    

    checkans(userseq.length-1);
}

let allbtns=document.querySelectorAll(".btn");

for(btn of allbtns){
    btn.addEventListener("click",btnpress);

}

function reset(){
    started=false;
    userseq=[];
    gameseq=[];
    level=0;
    

}
    

