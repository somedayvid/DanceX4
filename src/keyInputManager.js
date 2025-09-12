let keys = {
  ArrowLeft: {
    name: "ArrowLeft",
    pressed: false,
    down: false,
    number: 0
  },
  ArrowUp: {
    name: "ArrowUp",
    pressed: false,
    down: false,
    number: 1
  },
  ArrowRight: {
    name: "ArrowRight",
    pressed: false,
    down: false,
    number: 2
  },
  ArrowDown: {
    name: "ArrowDown",
    pressed: false,
    down: false,
    number: 3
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

const assignNewKeys = (oldKey, newKey) =>{

}

export {keyDown, keyUp, assignNewKeys, keys}