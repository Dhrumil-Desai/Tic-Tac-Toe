let box=document.querySelectorAll(".box");
let reset= document.querySelector("#reset");
let newgamebtn=document.querySelector("#newbtn");
let msgcontainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");
let moveCount=0;

let turnO= true; 

const winpattern=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const resetGame=()=>{
    turnO=true;
    moveCount=0;
    enableBoxe();
    msgcontainer.classList.add("hide");
};

box.forEach((box)=>{
    box.addEventListener("click", ()=>{
        console.log("box was clicked");
        if(turnO){
            box.innerText='O';
            turnO=false;
        }else{
            box.innerText='X';
            turnO=true;
        }
        box.disabled=true;
        moveCount++;
        checkwin();
    });
});


const disableBoxe=()=>{
    for(let b of box){
        b.disabled=true;
    }
}

const enableBoxe=()=>{
    for(let b of box){
        b.disabled=false;
        b.innerText="";
    }
}


const showwinner=(winner)=>{
    msg.innerText=`Congratulations. Winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disableBoxe();
}

const checkwin=()=>{
    for(let pattern of winpattern){
        let pos1val = box[pattern[0]].innerText;
        let pos2val = box[pattern[1]].innerText;
        let pos3val = box[pattern[2]].innerText;

        if(pos1val != "" && pos2val != "" && pos3val!=""){
            if(pos1val == pos2val && pos2val == pos3val){
                console.log("winner",pos1val);
                showwinner(pos1val);
            }
        }
        if(moveCount===9){
            msg.innerText="Game is Draw!";
            msgcontainer.classList.remove("hide");
            disableBoxe();
        }
    }
};

newgamebtn.addEventListener("click",resetGame);
reset.addEventListener("click",resetGame);