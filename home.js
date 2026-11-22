favpos1.style.display = "none";
counter1 = 0
function fullstar1(){
    star1 = document.getElementById("star1");
    favpos1 = document.getElementById("favpos1");
    counter1 +=1
    if (counter1%2!=0){
        favpos1.style.display = "flex";
        star1.innerHTML = "<img src='photos/starfull.png' style='height:20;width:20;background: none;border:none;padding:0;'>"
    } else{
        favpos1.style.display = "none";
        star1.innerHTML = "<img src='photos/star.jpg' style='height:20;width:20;background: none;border:none;padding:0;'>"
    }
}

favpos2.style.display = "none";
counter2 = 0
function fullstar2(){
    star2 = document.getElementById("star2");
    favpos2 = document.getElementById("favpos2");
    counter2 +=1
    if (counter2%2!=0){
        favpos2.style.display = "flex";
        star2.innerHTML = "<img src='photos/starfull.png' style='height:20;width:20;background: none;border:none;padding:0;'>"
    } else{
        favpos2.style.display = "none";
        star2.innerHTML = "<img src='photos/star.jpg' style='height:20;width:20;background: none;border:none;padding:0;'>"
    }
}

favpos3.style.display = "none";
counter3 = 0
function fullstar3(){
    star3 = document.getElementById("star3");
    favpos3 = document.getElementById("favpos3");
    counter3 +=1
    if (counter3%2!=0){
        favpos3.style.display = "flex";
        star3.innerHTML = "<img src='photos/starfull.png' style='height:20;width:20;background: none;border:none;padding:0;'>"
    } else{
        favpos3.style.display = "none";
        star3.innerHTML = "<img src='photos/star.jpg' style='height:20;width:20;background: none;border:none;padding:0;'>"
    }
}
