
// console.log('comments here')
// step 1: add event listener
document.getElementById('commentBtn').addEventListener('click', function(){
    // console.log('btn active')

    // let commentText = document.getElementsByClassName('commentText')
    // console.log(commentText);

    // step 2: get textarea by its id
    let areaText = document.getElementById('areaText')
    // console.log(areaText);

    // step 3: set textarea value
    let areaTextValue = areaText.value;
    // console.log(areaTextValue);

    // step 4: get parent div where i append new comments 
    let commentContainer = document.getElementById('commentsContainer');
    // console.log(commentContainer)

    // step 5: create new p element to set new comments
    let commentsP = document.createElement('p');
    commentsP.innerText = areaTextValue;
    commentsP.classList.add('commentText')
    // console.log(commentsP)

    // step 6: append chile to its parent div
    // commentContainer.appendChild(commentsP);
    commentContainer.append(commentsP) // its also works

    // steps 7: remove text auto from textarea box
    areaText.value = '';

})