// ==========================================
// ALLAVI.NET MUSIC SYSTEM
// ==========================================


// ================================
// MAGNETIC FIELDS CD PLAYER
// ================================


let cdSong = 0;


const cdSongs = [

    {
        title: "THE MAGNETIC FIELDS",
        dancer: "images/dancer1.gif",
        audio: "music/magnetic.mp3"
    },

    {
        title: "PULP",
        dancer: "images/dancer2.gif",
        audio: "music/pulp.mp3"
    },

    {
        title: "BLUR",
        dancer: "images/dancer3.gif",
        audio: "music/blur.mp3"
    }

];


let musicPlayer = new Audio();



// CLICK CD

function openCD(){


    let cd =
    document.querySelector(".cd-case");


    cd.classList.add("cd-open");


    document.getElementById("dance-box").style.display="block";


    playCDSong();


}



// CHANGE CD SONG BY CLICKING DANCER

function nextSong(){


    cdSong++;


    if(cdSong >= cdSongs.length){

        cdSong = 0;

    }


    playCDSong();


}



function playCDSong(){


    let song = cdSongs[cdSong];


    document.getElementById("danceGif").src =
    song.dancer;


    document.querySelector(".song-title").innerHTML =
    song.title;



    musicPlayer.src =
    song.audio;


    musicPlayer.play();



}




// ================================
// CASSETTE PLAYER
// ================================


let cassetteSong = 0;



const cassetteSongs = [

    {
        title:"PULP - Disco 2000s",
        audio:"music/Disco 2000s.mp3",
        left:"images/dancer1.gif",
        right:"images/dancer2-.gif"
    },


    {
        title:"Glorydays",
        audio:"music/Glorydays.mp3",
        left:"images/dancer2.gif",
        right:"images/dancer3.gif"
    },


    {
        title:"Marrying For Love",
        audio:"music/Marrying4love.mp3",
        left:"images/dancer3.gif",
        right:"images/dancer1.gif"
    }


];





function playCassette(){


    let tape =
    document.querySelector(".tiny-cassette");



    tape.classList.add("cassette-drop");



    let song =
    cassetteSongs[cassetteSong];



    musicPlayer.src =
    song.audio;


    musicPlayer.play();



    document.querySelector(".cassette-status").innerHTML =
    "♫ NOW PLAYING:<br>" + song.title;



let leftDancer =
document.getElementById("leftDancer");

let rightDancer =
document.getElementById("rightDancer");

leftDancer.src = song.left;
rightDancer.src = song.right;

leftDancer.style.display="block";
rightDancer.style.display="block";



    cassetteSong++;



    if(cassetteSong >= cassetteSongs.length){

        cassetteSong=0;

    }


}




// ================================
// STOP EVERYTHING
// ================================


function stopMusic(){

musicPlayer.pause();

musicPlayer.currentTime=0;

document.getElementById("leftDancer").style.display="none";
document.getElementById("rightDancer").style.display="none";

}