import {keys} from './keyInputManager.js';
import * as select from './song-selection.js';

let screens = {
    Home : "Home",
    Upload : "Upload",
    SongSelection : "SongSelection",
    Loading : "Loading",
    Gameplay : "Gameplay",
    Options : "Options",
    Tutorial : "Tutorial"
};
let currentScreen = screens.Home;
let previousScreen = screens.Home;

let home;
let songsWheel;
let gameplay;
let options;
let upload;
let tutorial;

const init = () =>{
    home = document.querySelector("#home");
    songsWheel = document.querySelector("#song-selection");
    gameplay = document.querySelector("#gameplay");
    upload = document.querySelector("#upload");
    options = document.querySelector("#options");
    tutorial = document.querySelector("#tutorial");
}

const keyInput = () =>{
    switch(currentScreen){
        case screens.Home:
            if(keys.ArrowLeft.pressed){
                currentScreen = screens.Upload;
                home.style.display = "none";
                upload.style.display = "block"
            }
            else if(keys.ArrowUp.pressed){
                currentScreen = screens.SongSelection;
                home.style.display = "none";
                songsWheel.style.display = "block";
            }
            else if(keys.ArrowRight.pressed){
                currentScreen = screens.Options;
                home.style.display = "none";
                options.style.display = "block";
            }
            else if(keys.ArrowDown.pressed){
                currentScreen = screens.Tutorial;
                home.style.display = "none";
                tutorial.style.display = "block";
            }
            break;
        case screens.Tutorial:
            if(keys.ArrowUp.pressed){
                currentScreen = screens.Home;
                home.style.display = "block";
                tutorial.style.display = "none";
            }
            break;
        case screens.Upload:
            if(keys.ArrowRight.pressed){
                currentScreen = screens.Home;
                home.style.display = "block";
                upload.style.display = "none";
            }
            break;
        case screens.Options:
            if(keys.ArrowLeft.pressed){
                currentScreen = screens.Home;
                home.style.display = "block";
                options.style.display = "none";
            }
            break;
        case screens.SongSelection:
            if(keys.ArrowDown.pressed){
                currentScreen = screens.Home;
                home.style.display = "block";
                songsWheel.style.display = "none";
            }
            else if(keys.ArrowUp.pressed){
                currentScreen = screens.Gameplay;
            }
            select.keyPress();
            break;
        case screens.Gameplay:

            break;
    }
}

export {init, keyInput, currentScreen, screens};