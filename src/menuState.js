import {keys} from './keyInputManager.js';

let screens = {
    Home : "Home",
    Upload : "Upload",
    SongSelection : "SongSelection",
    Gameplay : "Gameplay",
    Options : "Options",
    Tutorial : "Tutorial"
};
let currentScreen = screens.Home;
let previousScreen = screens.Home;

let title;
let songsWheel;
let gameplay;
let options;

const init = () =>{
    title = document.querySelector("#text-info");
    songsWheel = document.querySelector("#songs-wheel");
    gameplay = document.querySelector("#gameplay");
    options = document.querySelector("#options-screen");
}

const keyInput = () =>{
    switch(currentScreen){
        case screens.Home:
            if(keys.ArrowLeft.pressed){
                currentScreen = screens.Upload;
            }
            else if(keys.ArrowUp.pressed){
                currentScreen = screens.SongSelection;
            }
            else if(keys.ArrowRight.pressed){
                currentScreen = screens.Options;
            }
            else if(keys.ArrowDown.pressed){
                currentScreen = screens.Tutorial;
            }
            break;
        case screens.Tutorial:
            if(keys.ArrowUp.pressed){
                currentScreen = screens.Home;
            }
            break;
        case screens.Upload:
            if(keys.ArrowRight.pressed){
                currentScreen = screens.Home;
            }
            break;
        case screens.Options:
            if(keys.ArrowLeft.pressed){
                currentScreen = screens.Home;
            }
            break;
        case screens.SongSelection:
            if(keys.ArrowDown.pressed){
                currentScreen = screens.Home;
            }
            break;
    }
    // console.log(currentScreen);
}

const changeMenu = () =>{
    switch(currentScreen){
        case screens.Home:

            break;
    }
}

export {init, keyInput, currentScreen, screens};