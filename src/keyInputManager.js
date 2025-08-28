let keys = {
  ArrowLeft: {
    name: "ArrowLeft",
    pressed: false,
    down: false
  },
  ArrowUp: {
    name: "ArrowUp",
    pressed: false,
    down: false
  },
  ArrowRight: {
    name: "ArrowRight",
    pressed: false,
    down: false
  },
  ArrowDown: {
    name: "ArrowDown",
    pressed: false,
    down: false
  }
};

const keyDown = (e) => {
    let pressed = e.key;

    if(pressed == keys.ArrowLeft.name || 
        pressed == keys.ArrowUp.name || 
        pressed == keys.ArrowRight.name || 
        pressed == keys.ArrowDown.name)
    {
        if(!keys[pressed].down){
            keys[pressed].pressed = true;
        }
        else{
            keys[pressed].pressed = false;
        }
        keys[pressed].down = true;
    }
}

const keyUp = (e) => {
    let pressed = e.key;
    if(pressed == keys.ArrowLeft.name || 
        pressed == keys.ArrowUp.name || 
        pressed == keys.ArrowRight.name || 
        pressed == keys.ArrowDown.name)
    {      
        keys[pressed].down = false;
        keys[pressed].pressed = false;
    } 
}

export {keyDown, keyUp, keys}