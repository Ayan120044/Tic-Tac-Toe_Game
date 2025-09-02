let boxes=document.querySelectorAll('.boxes');
let statushead=document.querySelector('h3');
let turn="X";
let moves=0;
let gameover=false;

// audio
function tapsound(){
    let audio=new Audio("contentOfGame/tap.mp3");
    audio.play();
}
const winPatterns=[[0,1,2],[3,4,5],[6,7,8], // rows
                    [0,3,6],[1,4,7],[2,5,8], //columns
                    [0,4,8],[2,4,6]]; // diagonals
// win
function checkWin(player){
    return winPatterns.some(pattern => {
        return pattern.every(index => {
            return boxes[index].classList.contains(player+"img");
        });
    });
}
// draw
function checkDraw(){
    return (moves===9 && !gameover);
}

for(let i=0;i<boxes.length;i++){
    boxes[i].addEventListener('click',()=>{
        if(gameover){
            return;
        }

        if(boxes[i].classList.contains('Ximg') || boxes[i].classList.contains('Oimg')){
            return;
        }
        
        moves++;

        if(turn==="X"){
            boxes[i].classList.add('Ximg');
            tapsound();
            turn="O";
            if(checkWin("X")){
                statushead.textContent=`🎉 Player X Wins!`;
                gameover=true;
                window.location.href="window.html";
                return;
        }
            statushead.innerText="Player O's turn";
        }
        else{
            boxes[i].classList.add('Oimg');
            tapsound();
            turn="X";
            if(checkWin("O")){
                statushead.textContent=`🎉 Player O Wins!`;
                gameover=true;
                window.location.href="window.html";
                return;
        }
            statushead.innerText="Player X's turn";
        }

        if(checkDraw()){
            statushead.textContent= "🤝 It's a Draw!";
            gameover=true;
            window.location.href="drawWindow.html";
            return;
        }
});
}