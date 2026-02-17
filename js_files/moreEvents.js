
// console.log('more events')

// document.getElementById('btn').addEventListener('mouseenter',function(){
//     // console.log('mouse entered')
//     let inputName = document.getElementById('inputName')
//     console.log(inputName)
// })

// document.getElementById('inputName').addEventListener('mouseenter',function(){
//     console.log('mouse entered into name')
// })
// document.getElementById('inputEmail').addEventListener('mouseenter',function(){
//     console.log('mouse entered into email')
// })
document.getElementById('inputName').addEventListener('keyup',function(event){
    console.log('typing', event.target.value)
})
document.getElementById('inputEmail').addEventListener('keyup',function(event){
    console.log('typing', event.target.value)
})





// delete typing matched

document.getElementById('deleteBtn').addEventListener('click', function(){
    // console.log('button active')
    let deleteH2 = document.getElementById('deleteH2');
        // deleteH2.style.display = 'none' // its also working
        deleteH2.innerText = 'congratulations for your success'
        deleteH2.style.color = 'red';
        deleteH2.style.fontSize = '2.5em'
})

document.getElementById('deleteInput').addEventListener('keyup',function(event){
    let inputText = event.target.value;
    // console.log('typing', inputText)
    let deleteBtn = document.getElementById('deleteBtn');
    if (inputText === 'delete') {
        // console.log('deleted success')
        deleteBtn.removeAttribute('disabled')

        // let deleteH2 = document.getElementById('deleteH2');
        // deleteH2.style.display = 'none'  // its working
        
    }
    else{
        // console.log('writing other text')
        deleteBtn.setAttribute('disabled', true)
    }
})