const time = document.getElementById('timer');
let timer=null;
let start_time=0;
let elapsedtime=0;
let iswork=false;


function start(){
    if(!iswork){
        start_time= Date.now()- elapsedtime;
        timer=setInterval(update,1);
        iswork=true;
        

    }
   
}
function stop(){
    clearInterval(timer);
    iswork=false;
}
function reset(){
    clearInterval(timer);
    timer=null;
    start_time=0;
    elapsedtime=0;
    iswork=false;
    time.textContent="00:00:00:00"
}
function update(){
    const currentime=Date.now();
    elapsedtime=currentime-start_time;

    let hour = Math.floor(elapsedtime/(1000*60*60));
    let minute = Math.floor(elapsedtime/(1000*60) % 60 );
    let secend = Math.floor(elapsedtime / 1000 % 60 );
    let milisecend = Math.floor(elapsedtime  %1000 /10 );

    hour=String(hour).padStart(2,"0")
    minute=String(minute).padStart(2,"0")
    secend=String(secend).padStart(2,"0")
    milisecend=String(milisecend).padStart(2,"0")
    time.textContent=`${hour}:${minute}:${secend}:${milisecend}`
    
    

}