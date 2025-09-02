let news=document.querySelector('#news');
let play_now=document.querySelector('#play-now');
let st_game=document.querySelector('#st-game');
let rules=document.querySelector('.rules');

news.addEventListener('click',()=>{
    window.open("https://gamerant.com/gaming/","_blank");
});

play_now.addEventListener('click',()=>{
    window.open("main_game.html","_blank");
});

st_game.addEventListener('click',()=>{
    window.open("main_game.html","_blank");
});
rules.addEventListener('click',()=>{
    window.open("https://www.exploratorium.edu/explore/puzzles/tictactoe","_blank");
});