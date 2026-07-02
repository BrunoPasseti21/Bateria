document.body.addEventListener('keyup', (event)=>{
    playSound(event.code.toLowerCase());
});

document.querySelector('.composer button').addEventListener('click', ()=>{
    let song = document.querySelector('#input').value;
    let waitTime = document.querySelector('#waitTime').value;

    if (waitTime <= 0){        
        waitTime = 250;
    }

    if (song !== ''){
        let songArray = song.split('');        

        playComposition(songArray, waitTime);
    }
});

function playSound(sound){
    let audioElement = document.querySelector(`#s_${sound}`);
    let keyElement = document.querySelector(`div[data-key="${sound}"]`);

    if (audioElement) {
        audioElement.currentTime = 0;
        audioElement.play();
    }

    if (keyElement) {
        keyElement.classList.add('active');

        setTimeout(() => {
            keyElement.classList.remove('active');
        }, 300);
    }
}

function playComposition(songArray, waitTime = 250){
    songArray.forEach((songItem, index) => {
        setTimeout(()=>{
            playSound(`key${songItem}`)
        }, index * waitTime);
    });
}