
// console.log('alert')
// alert('hello world')

document.getElementById('handlerBtn').addEventListener('click', function(){
    // console.log(33)
    // document.body.style.color = 'gray';
    let h1Title = document.getElementById('h1Title')
    // console.log(h1Title)
    h1Title.innerText = 'Hello bangladesh!'
    h1Title.style.color = 'red';

    let h2Title = document.getElementById('h2Title');
    // console.log(h2Title)
    h2Title.innerText = 'changed text'
    h2Title.style.color = 'gold'

    let pTitle = document.getElementById('pTitle');
    // pTitle.innerText += 1;
    pTitle.style.fontSize = '2em'

})



// update data 

document.getElementById('inputBtn').addEventListener('click',function(){
    // console.log('btn clicked')
    let inputText = document.getElementById('inputText');
    // console.log(inputText);
    let inputName = inputText.value;
    // console.log('name', inputName);

    let updateName = document.getElementById('name');
    // console.log(updateName);
    updateName.innerText = inputName;
})

document.getElementById('remove').addEventListener('click', function(){
    let inputText = document.getElementById('inputText');
    // console.log(inputText)
})