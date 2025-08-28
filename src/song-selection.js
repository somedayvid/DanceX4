import {songs} from './songLibrary.js';
import {keys} from './keyInputManager.js';
import * as audio from "./audio.js";

let libraryIndex = 0;
let songPlaying = false;
let songInfo;

const init = () =>{
    songInfo = document.querySelector("#song");
    displaySongs();
}

const displaySongs = () =>{
    songInfo.children[1].innerHTML = songs[libraryIndex].artist
    songInfo.children[0].innerHTML = songs[libraryIndex].name;
}

const changeSong = (direction) =>{
    libraryIndex += direction;
    if(libraryIndex < 0){
        libraryIndex = songs.length - 1;
    }
    else if(libraryIndex > songs.length - 1){
        libraryIndex = 0;
    }
    displaySongs();
}

const keyPress = () =>{
    if(keys.ArrowLeft.pressed){
        changeSong(-1);
    }
    else if(keys.ArrowRight.pressed){
        changeSong(1);
    }
    else if(keys.ArrowUp.pressed){
        audio.loadBeatsAndSong(songs[libraryIndex].filepath)
            .then(audio.playCurrentSound()); 
    }
}

export {init, displaySongs, keyPress, songPlaying}