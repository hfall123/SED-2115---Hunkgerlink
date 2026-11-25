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
        star1.innerHTML = "<img src='photos/star.png' style='height:20;width:20;background: none;border:none;padding:0;'>"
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
        star2.innerHTML = "<img src='photos/star.png' style='height:20;width:20;background: none;border:none;padding:0;'>"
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
        star3.innerHTML = "<img src='photos/star.png' style='height:20;width:20;background: none;border:none;padding:0;'>"
    }
}

counterR1 = 0
function open1_role(){
    role1 = document.getElementById("desc1-role");
    counterR1 +=1
    if (counterR1%2!=0){
        role1.innerHTML = "<span>role description &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span> <ul><li>thing 1</li><li>thing 2</li></ul>";
    } else {
        role1.innerHTML = "<span>role description &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span>";
    }
}

counterS1 = 0
function open1_skill(){
    skill1 = document.getElementById("desc1-skill");
    counterS1 +=1
    if (counterS1%2!=0){
        skill1.innerHTML = "<span>skill requirements &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span> <ul><li>thing 1</li><li>thing 2</li></ul>";
    } else {
        skill1.innerHTML = "<span>skill requirements &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span>";
    }
}

counterT1 = 0
function open1_time(){
    time1 = document.getElementById("desc1-time");
    counterT1 +=1
    if (counterT1%2!=0){
        time1.innerHTML = "<span>time commitment &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span> <ul><li>thing 1</li><li>thing 2</li></ul>";
    } else {
        time1.innerHTML = "<span>time commitment &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span>";
    }
}

counterE1 = 0
function open1_expect(){
    expect1 = document.getElementById("desc1-expect");
    counterE1 +=1
    if (counterE1%2!=0){
        expect1.innerHTML = "<span>expected aquired skills &emsp;&emsp;&emsp;&emsp;v</span> <ul><li>thing 1</li><li>thing 2</li></ul>";
    } else {
        expect1.innerHTML = "<span>expected aquired skills &emsp;&emsp;&emsp;&emsp;v</span>";
    }
}

counterR2 = 0
function open2_role(){
    role2 = document.getElementById("desc2-role");
    counterR2 +=1
    if (counterR2%2!=0){
        role2.innerHTML = "<span>role description &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span> <ul><li>thing 1</li><li>thing 2</li></ul>";
    } else {
        role2.innerHTML = "<span>role description &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span>";
    }
}

counterS2 = 0
function open2_skill(){
    skill2 = document.getElementById("desc2-skill");
    counterS2 +=1
    if (counterS2%2!=0){
        skill2.innerHTML = "<span>skill requirements &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span> <ul><li>thing 1</li><li>thing 2</li></ul>";
    } else {
        skill2.innerHTML = "<span>skill requirements &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span>";
    }
}

counterT2 = 0
function open2_time(){
    time2 = document.getElementById("desc2-time");
    counterT2 +=1
    if (counterT2%2!=0){
        time2.innerHTML = "<span>time commitment &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span> <ul><li>thing 1</li><li>thing 2</li></ul>";
    } else {
        time2.innerHTML = "<span>time commitment &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span>";
    }
}

counterE2 = 0
function open2_expect(){
    expect2 = document.getElementById("desc2-expect");
    counterE2 +=1
    if (counterE2%2!=0){
        expect2.innerHTML = "<span>expected aquired skills &emsp;&emsp;&emsp;&emsp;v</span> <ul><li>thing 1</li><li>thing 2</li></ul>";
    } else {
        expect2.innerHTML = "<span>expected aquired skills &emsp;&emsp;&emsp;&emsp;v</span>";
    }
}

counterR3 = 0
function open3_role(){
    role3 = document.getElementById("desc3-role");
    counterR3 +=1
    if (counterR3%2!=0){
        role3.innerHTML = "<span>role description &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span> <ul><li>thing 1</li><li>thing 2</li></ul>";
    } else {
        role3.innerHTML = "<span>role description &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span>";
    }
}

counterS3 = 0
function open3_skill(){
    skill3 = document.getElementById("desc3-skill");
    counterS3 +=1
    if (counterS3%2!=0){
        skill3.innerHTML = "<span>skill requirements &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span> <ul><li>thing 1</li><li>thing 2</li></ul>";
    } else {
        skill3.innerHTML = "<span>skill requirements &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span>";
    }
}

counterT3 = 0
function open3_time(){
    time3 = document.getElementById("desc3-time");
    counterT3 +=1
    if (counterT3%2!=0){
        time3.innerHTML = "<span>time commitment &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span> <ul><li>thing 1</li><li>thing 2</li></ul>";
    } else {
        time3.innerHTML = "<span>time commitment &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span>";
    }
}

counterE3 = 0
function open3_expect(){
    expect3 = document.getElementById("desc3-expect");
    counterE3 +=1
    if (counterE3%2!=0){
        expect3.innerHTML = "<span>expected aquired skills &emsp;&emsp;&emsp;&emsp;v</span> <ul><li>thing 1</li><li>thing 2</li></ul>";
    } else {
        expect3.innerHTML = "<span>expected aquired skills &emsp;&emsp;&emsp;&emsp;v</span>";
    }
}

counterR1_F = 0
function open1_role_F(){
    role1_F = document.getElementById("desc1-role-f");
    counterR1_F +=1
    if (counterR1_F%2!=0){
        role1_F.innerHTML = "<span>role description &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span> <ul><li>thing 1</li><li>thing 2</li></ul>";
    } else {
        role1_F.innerHTML = "<span>role description &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span>";
    }
}

counterS1_F = 0
function open1_skill_F(){
    skill1_F = document.getElementById("desc1-skill-f");
    counterS1_F +=1
    if (counterS1_F%2!=0){
        skill1_F.innerHTML = "<span>skill requirements &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span> <ul><li>thing 1</li><li>thing 2</li></ul>";
    } else {
        skill1_F.innerHTML = "<span>skill requirements &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span>";
    }
}

counterT1_F = 0
function open1_time_F(){
    time1_F = document.getElementById("desc1-time-f");
    counterT1_F +=1
    if (counterT1_F%2!=0){
        time1_F.innerHTML = "<span>time commitment &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span> <ul><li>thing 1</li><li>thing 2</li></ul>";
    } else {
        time1_F.innerHTML = "<span>time commitment &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span>";
    }
}

counterE1_F = 0
function open1_expect_F(){
    expect1_F = document.getElementById("desc1-expect-f");
    counterE1_F +=1
    if (counterE1_F%2!=0){
        expect1_F.innerHTML = "<span>expected aquired skills &emsp;&emsp;&emsp;&emsp;v</span> <ul><li>thing 1</li><li>thing 2</li></ul>";
    } else {
        expect1_F.innerHTML = "<span>expected aquired skills &emsp;&emsp;&emsp;&emsp;v</span>";
    }
}

counterR2_F = 0
function open2_role_F(){
    role2_F = document.getElementById("desc2-role-f");
    counterR2_F +=1
    if (counterR2_F%2!=0){
        role2_F.innerHTML = "<span>role description &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span> <ul><li>thing 1</li><li>thing 2</li></ul>";
    } else {
        role2_F.innerHTML = "<span>role description &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span>";
    }
}

counterS2_F = 0
function open2_skill_F(){
    skill2_F = document.getElementById("desc2-skill-f");
    counterS2_F +=1
    if (counterS2_F%2!=0){
        skill2_F.innerHTML = "<span>skill requirements &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span> <ul><li>thing 1</li><li>thing 2</li></ul>";
    } else {
        skill2_F.innerHTML = "<span>skill requirements &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span>";
    }
}

counterT2_F = 0
function open2_time_F(){
    time2_F = document.getElementById("desc2-time-f");
    counterT2_F +=1
    if (counterT2_F%2!=0){
        time2_F.innerHTML = "<span>time commitment &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span> <ul><li>thing 1</li><li>thing 2</li></ul>";
    } else {
        time2_F.innerHTML = "<span>time commitment &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span>";
    }
}

counterE2_F = 0
function open2_expect_F(){
    expect2_F = document.getElementById("desc2-expect-f");
    counterE2_F +=1
    if (counterE2_F%2!=0){
        expect2_F.innerHTML = "<span>expected aquired skills &emsp;&emsp;&emsp;&emsp;v</span> <ul><li>thing 1</li><li>thing 2</li></ul>";
    } else {
        expect2_F.innerHTML = "<span>expected aquired skills &emsp;&emsp;&emsp;&emsp;v</span>";
    }
}

counterR3_F = 0
function open3_role_F(){
    role3_F = document.getElementById("desc3-role-f");
    counterR3_F +=1
    if (counterR3_F%2!=0){
        role3_F.innerHTML = "<span>role description &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span> <ul><li>thing 1</li><li>thing 2</li></ul>";
    } else {
        role3_F.innerHTML = "<span>role description &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span>";
    }
}

counterS3_F = 0
function open3_skill_F(){
    skill3_F = document.getElementById("desc3-skill-f");
    counterS3_F +=1
    if (counterS3_F%2!=0){
        skill3_F.innerHTML = "<span>skill requirements &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span> <ul><li>thing 1</li><li>thing 2</li></ul>";
    } else {
        skill3_F.innerHTML = "<span>skill requirements &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span>";
    }
}

counterT3_F = 0
function open3_time_F(){
    time3_F = document.getElementById("desc3-time-f");
    counterT3_F +=1
    if (counterT3_F%2!=0){
        time3_F.innerHTML = "<span>time commitment &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span> <ul><li>thing 1</li><li>thing 2</li></ul>";
    } else {
        time3_F.innerHTML = "<span>time commitment &ensp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;v</span>";
    }
}

counterE3_F = 0
function open3_expect_F(){
    expect3_F = document.getElementById("desc3-expect-f");
    counterE3_F +=1
    if (counterE3_F%2!=0){
        expect3_F.innerHTML = "<span>expected aquired skills &emsp;&emsp;&emsp;&emsp;v</span> <ul><li>thing 1</li><li>thing 2</li></ul>";
    } else {
        expect3_F.innerHTML = "<span>expected aquired skills &emsp;&emsp;&emsp;&emsp;v</span>";
    }
}

