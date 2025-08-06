const moodsongs={
happpy:{
    title:"feel happy😀",
    link:"https://www.youtube.com/embed/pIvf9bOPXIw?si=HJ1zk4sv8W1s5_-l",

},
relax:{
    title:"be relax😎",
    link:"https://www.youtube.com/embed/FjHGZj2IjBk?si=uX3pd9h6vZ-NrAG9",
},
party:{
    title:"lets do party🥳",
link:"https://www.youtube.com/embed/Wd7H311MrWA?si=rO45YGubl_NhUbRu",
},
motivated:{
    title:"motivation booster👹👹",
link:"https://www.youtube.com/embed/9yuNuODyRK0?si=02d_p0-aPcXbJvRT",
}



};

//image section
document.getElementById("happpy").addEventListener("click",function(){
    showSong("happpy");
})
document.getElementById("relax").addEventListener("click",function(){
    showSong("relax");
})
document.getElementById("party").addEventListener("click",function(){
    showSong("party");
})
document.getElementById("motivated").addEventListener("click",function(){
    showSong("motivated");
})


//showsong function
function showSong(mood){
    const song=moodsongs[mood]
    const resultDiv=document.getElementById("result");
    resultDiv.innerHTML=`<h2>${song.title}</h2> 
    <iframe src="${song.link}"allowfullscreen></iframe>`;

}













