import {keys} from './keyInputManager.js';
import * as select from './song-selection.js';
import { changeOutlineArrowPos } from './visualizer.js';
import { setupWebaudio } from './audio.js';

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
let firstTime = true;

let home;
let songsWheel;
let gameplay;
let options;
let upload;
let tutorial;

let optionSelection = [
    "Music Volume",
    "SFX Volume",
    "Note Click Effect",
    "Custom Bindings"
]
let currentOptionIndex = 0;

let maxVolume = 10;
let musicVolume = maxVolume/2;

let noteClickActive = true;
let sfxVolume = musicVolume;

let optionChildren;

let currentKeys = [
    
]
let keyChangeIndex = 2;


const DEFAULTS = Object.freeze({
    bass  : "media/Bloom - Necry Talkie/bass.mp3",
    drums : "media/Bloom - Necry Talkie/drums.mp3",
    instrumental: "media/Bloom - Necry Talkie/instrumental.mp3",
    other: "media/Bloom - Necry Talkie/other.mp3",
    fullSong: "media/Bloom - Necry Talkie/original.mp3"
});

const init = () =>{
    home = document.querySelector("#home");
    songsWheel = document.querySelector("#song-selection");
    gameplay = document.querySelector("#gameplay");
    upload = document.querySelector("#upload");
    options = document.querySelector("#options");
    tutorial = document.querySelector("#tutorial");

    currentOptionIndex = 0;
    optionChildren = options.children;
}

const swapScreens = (deactivate, activate) =>{
    deactivate.style.display = "none";
    activate.style.display = "block"
}

const nextOption = () =>{
    optionChildren[currentOptionIndex].remove("selected-option");
    currentOptionIndex++;
    if(currentOptionIndex == optionSelection.length){
        currentOptionIndex = 0;
        optionChildren[currentOptionIndex].add("selected-option");
    }
}

const keyInput = () =>{
    switch(currentScreen){
        case screens.Home:
            if(keys.ArrowLeft.pressed){
                currentScreen = screens.Upload;
                swapScreens(home, upload);
                
            }
            else if(keys.ArrowUp.pressed){
                currentScreen = screens.SongSelection;
                swapScreens(home, songsWheel);
            }
            else if(keys.ArrowRight.pressed){
                currentScreen = screens.Options;
                //swapScreens(home, options);
                home.style.display = "none";
                options.style.display = "flex";
            }
            else if(keys.ArrowDown.pressed){
                currentScreen = screens.Tutorial;
                swapScreens(home, tutorial);
            }
            break;
        case screens.Tutorial:
            if(keys.ArrowUp.pressed){
                currentScreen = screens.Home;
                swapScreens(tutorial, home);
            }
            break;
        case screens.Upload:
            if(keys.ArrowRight.pressed){
                currentScreen = screens.Home;
                swapScreens(upload, home);
            }
            break;
        case screens.Options:
            if(keys.ArrowLeft.pressed){
                currentScreen = screens.Home;
                currentOptionIndex = 0;
                swapScreens(options, home);
            }
            else if(keys.ArrowRight.pressed){
                nextOption();
            }
            else if(keys.ArrowDown.pressed){
                switch(currentOptionIndex){
                    case 0:
                        if(musicVolume > 0){
                            musicVolume--;
                            options.body.children[musicVolume].remove('vol-on');
                        }
                        else{
                            //play some error sound
                        }
                        break;
                    case 1:
                        if(sfxVolume > 0){
                            sfxVolume--;
                        }
                        else{
                            //play some error sound
                        }
                         break;
                    case 2:
                        noteClickActive = false;
                        break;
                    case 3:

                        break;
                }
            }
            else if(keys.ArrowUp.pressed){
       switch(currentOptionIndex){
                    case 0:
                        if(musicVolume < 10){
                            musicVolume++;
                            options.body.children[musicVolume].add('vol-on');
                        }
                        else{
                            //play some error sound
                        }
                        break;
                    case 1:
                        if(sfxVolume < 10){
                            sfxVolume++;
                        }
                        else{
                            //play some error sound
                        }
                         break;
                    case 2:
                        noteClickActive = true;
                        break;
                    case 3:
                        
                        break;
                }
            }
            break;
        case screens.SongSelection:
            if(firstTime){ 
                setupWebaudio(DEFAULTS.bass,DEFAULTS.drums,DEFAULTS.intrumental,DEFAULTS.other, DEFAULTS.fullSong);
                firstTime = false; 
            }
            if(keys.ArrowDown.pressed){
                currentScreen = screens.Home;
                swapScreens(songsWheel, home);
            }
            else if(keys.ArrowUp.pressed){
                currentScreen = screens.Gameplay;
            }
            select.keyPress();
            break;
        case screens.Gameplay:
            break;
    }
    changeOutlineArrowPos(currentScreen);
}

export {init, keyInput, currentScreen, screens};