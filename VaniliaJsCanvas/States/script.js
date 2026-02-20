const canvas = document.getElementById('canvas1');
const ctx = canvas.getContext('2d');
canvas.width = 400;
canvas.height = 400;

ctx.font = '25px impact';
//ctx.fillText("text", 100, 200);

class Alien {
  constructor(game){
    this.game = game;
    this.width = 120;
    this.height = 90;
    this.x = this.game.width*0.5 - this.width/2;
    this.y = this.game.height*0.5 - this.height/2;  
    this.colr = "green";
    this.counter = 0;
    this.maxCount = 200;
  }
  draw(cntxt){
    cntxt.fillStyle = this.colr;
    cntxt.fillRect(this.x, this.y, this.width, this.height);
  }
  pupuer(){}
}

class Idle extends Alien {
  start(){
    this.colr = 'red';
    this.text = 'IDLE! Press 2 to charge or 3 to swarm';
  }
  update(){
    console.log('idle');
    if (this.game.keys.has('2')){
      this.game.setAlienState(1)
    }else if (this.game.keys.has('3')){
      this.game.setAlienState(2);
    }
    //this.y--
  }
}
class Charge extends Alien {
  start(){
    this.colr = 'green';
    this.text = `Press 3 to swarm or wait for the counter to reach ${this.maxCount}`;
    this.counter = 0;
    
  }
  update(){
    //console.log('harge');
    if (this.game.keys.has('3')){
      this.game.setAlienState(2);
    }
    this.counter ++;
    console.log(this.counter);
    if(this.counter > this.maxCount){
      this.game.setAlienState(0);
    }
    // this.x++
    // this.y++
  }
  draw(){
    super.draw(ctx);
    ctx.fillText(this.counter, 15, 30)
  }
}
class Swarm extends Alien {
  start(){
    this.colr = 'blue';
    this.text = 'SWARMING Press 1 to Idle or 2 to swarm';
  }
  update(){
    console.log('swarm');
    if (this.game.keys.has('1')){
      this.game.setAlienState(0)
    }else if (this.game.keys.has('2')){
      this.game.setAlienState(0);
    }
  }
  // draw(context){
  //   super.draw(context);
  //   context.fillRect(10, 10, 30, 30);
  // }
}

class Game {
  constructor(canvas){
    this.canvas=canvas;
    this.width=canvas.width;
    this.height=canvas.height;
    this.keys = new Set();
    this.alienStates = [new Idle(this), new Charge(this), new Swarm(this)];
    //this.alien=new Alien(this);
    this.info = document.getElementById('info');
    // this.alien= this.alienStates[0];
    // this.alien.start();
    this.alien;
    this.setAlienState(0);

    window.addEventListener('keydown', e=>{
      this.keys.add(e.key);
      //console.log(this.keys);
    })
    window.addEventListener('keyup', e=>{
      this.keys.clear();
      //console.log(this.keys);
    })
  }
  
  setAlienState(state){
    this.alien = this.alienStates[state];
    this.alien.start();
    this.info.innerText = this.alien.text;
  }
  render(contekst){
    this.alien.update();
    this.alien.draw(contekst)
  }
}

const game = new Game(canvas);


function animate(){
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  game.render(ctx);
  requestAnimationFrame(animate);
}
requestAnimationFrame(animate);