// console.log('hello')

// option 2: 
function makeRed(){
    document.body.style.backgroundColor = 'red';
}
function fontBoroKoro(){
    document.body.style.fontSize = '30px'
}

// option 3:

let italicBtn = document.getElementById('italic_btn');

italicBtn.onclick = function italic(){
    document.body.style.fontStyle = 'italic';
    document.body.style.color = 'gray'
}

// option 4

let makePurple = document.getElementById('makePurple');
// console.log(makePurple)
makePurple.onclick = purpleMake;

function purpleMake(){
    document.body.style.color = 'purple' 
}

// option 5; add event listener

document.getElementById('makeGreen').addEventListener('click',function makeGreen(){
    // console.log(4444);
    // document.body.style.backgroundColor= 'green'
    let h1Title = document.getElementById('h1Title');
    // console.log(h1Title)
    h1Title.innerText = 'this is changed text.'
    h1Title.style.color = 'red';
})