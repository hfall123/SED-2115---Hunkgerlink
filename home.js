//Position cards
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

favpos4.style.display = "none";
let counter4 = 0;
function fullstar4() {
    const star4 = document.getElementById("star4");
    const favpos4 = document.getElementById("favpos4");
    counter4 += 1;
    if (counter4 % 2 !== 0) {
        favpos4.style.display = "flex";
        star4.innerHTML = "<img src='photos/starfull.png' style='height:20px;width:20px;background: none;border:none;padding:0;'>";
    } else {
        favpos4.style.display = "none";
        star4.innerHTML = "<img src='photos/star.png' style='height:20px;width:20px;background: none;border:none;padding:0;'>";
    }
}

favpos5.style.display = "none";
let counter5 = 0;
function fullstar5() {
    const star5 = document.getElementById("star5");
    const favpos5 = document.getElementById("favpos5");
    counter5 += 1;
    if (counter5 % 2 !== 0) {
        favpos5.style.display = "flex";
        star5.innerHTML = "<img src='photos/starfull.png' style='height:20px;width:20px;background: none;border:none;padding:0;'>";
    } else {
        favpos5.style.display = "none";
        star5.innerHTML = "<img src='photos/star.png' style='height:20px;width:20px;background: none;border:none;padding:0;'>";
    }
}

favpos6.style.display = "none";
let counter6 = 0;
function fullstar6() {
    const star6 = document.getElementById("star6");
    const favpos6 = document.getElementById("favpos6");
    counter6 += 1;
    if (counter6 % 2 !== 0) {
        favpos6.style.display = "flex";
        star6.innerHTML = "<img src='photos/starfull.png' style='height:20px;width:20px;background: none;border:none;padding:0;'>";
    } else {
        favpos6.style.display = "none";
        star6.innerHTML = "<img src='photos/star.png' style='height:20px;width:20px;background: none;border:none;padding:0;'>";
    }
}

// DROPDWN SELECTS on POSITION CARDS
function toggleDropdown(descId, listId) {
    const header = document.getElementById(descId);
    const list = document.getElementById(listId);

    if (list.style.display === "none") {
        list.style.display = "block";
        header.classList.add("open");
    } else {
        list.style.display = "none";
        header.classList.remove("open");
    }
}

// POSITIONS CARDS //
// Position 1
function open1_role() { toggleDropdown("desc1-role", "list1-role"); }
function open1_skill() { toggleDropdown("desc1-skill", "list1-skill"); }
function open1_time()   { toggleDropdown("desc1-time", "list1-time"); }
function open1_expect() { toggleDropdown("desc1-expect", "list1-expect"); }

// Position 2
function open2_role()   { toggleDropdown("desc2-role", "list2-role"); }
function open2_skill()  { toggleDropdown("desc2-skill", "list2-skill"); }
function open2_time()   { toggleDropdown("desc2-time", "list2-time"); }
function open2_expect() { toggleDropdown("desc2-expect", "list2-expect"); }

// Position 3
function open3_role()   { toggleDropdown("desc3-role", "list3-role"); }
function open3_skill()  { toggleDropdown("desc3-skill", "list3-skill"); }
function open3_time()   { toggleDropdown("desc3-time", "list3-time"); }
function open3_expect() { toggleDropdown("desc3-expect", "list3-expect"); }

// Position 4
function open4_role()   { toggleDropdown("desc4-role", "list4-role"); }
function open4_skill()  { toggleDropdown("desc4-skill", "list4-skill"); }
function open4_time()   { toggleDropdown("desc4-time", "list4-time"); }
function open4_expect() { toggleDropdown("desc4-expect", "list4-expect"); }

// Position 5
function open5_role()   { toggleDropdown("desc5-role", "list5-role"); }
function open5_skill()  { toggleDropdown("desc5-skill", "list5-skill"); }
function open5_time()   { toggleDropdown("desc5-time", "list5-time"); }
function open5_expect() { toggleDropdown("desc5-expect", "list5-expect"); }

// Position 6
function open6_role()   { toggleDropdown("desc6-role", "list6-role"); }
function open6_skill()  { toggleDropdown("desc6-skill", "list6-skill"); }
function open6_time()   { toggleDropdown("desc6-time", "list6-time"); }
function open6_expect() { toggleDropdown("desc6-expect", "list6-expect"); }



// FAVOURITE POSITION CARDS //
// Favorite Position 1
function open1_role_F()   { toggleDropdown("desc1-role-f", "list1-role-f"); }
function open1_skill_F()  { toggleDropdown("desc1-skill-f", "list1-skill-f"); }
function open1_time_F()   { toggleDropdown("desc1-time-f", "list1-time-f"); }
function open1_expect_F() { toggleDropdown("desc1-expect-f", "list1-expect-f"); }

// Favourite Position 2 (-f)
function open2_role_F()   { toggleDropdown("desc2-role-f", "list2-role-f"); }
function open2_skill_F()  { toggleDropdown("desc2-skill-f", "list2-skill-f"); }
function open2_time_F()   { toggleDropdown("desc2-time-f", "list2-time-f"); }
function open2_expect_F() { toggleDropdown("desc2-expect-f", "list2-expect-f"); }

// Favourite Position 3 (-f)
function open3_role_F()   { toggleDropdown("desc3-role-f", "list3-role-f"); }
function open3_skill_F()  { toggleDropdown("desc3-skill-f", "list3-skill-f"); }
function open3_time_F()   { toggleDropdown("desc3-time-f", "list3-time-f"); }
function open3_expect_F() { toggleDropdown("desc3-expect-f", "list3-expect-f"); }

// Favourite Position 4 (-f)
function open4_role_F()   { toggleDropdown("desc4-role-f", "list4-role-f"); }
function open4_skill_F()  { toggleDropdown("desc4-skill-f", "list4-skill-f"); }
function open4_time_F()   { toggleDropdown("desc4-time-f", "list4-time-f"); }
function open4_expect_F() { toggleDropdown("desc4-expect-f", "list4-expect-f"); }

// Favourite Position 4 (-f)
function open5_role_F()   { toggleDropdown("desc5-role-f", "list5-role-f"); }
function open5_skill_F()  { toggleDropdown("desc5-skill-f", "list5-skill-f"); }
function open5_time_F()   { toggleDropdown("desc5-time-f", "list5-time-f"); }
function open5_expect_F() { toggleDropdown("desc5-expect-f", "list5-expect-f"); }

// Favourite Position 5 (-f)
function open5_role_F()   { toggleDropdown("desc5-role-f", "list5-role-f"); }
function open5_skill_F()  { toggleDropdown("desc5-skill-f", "list5-skill-f"); }
function open5_time_F()   { toggleDropdown("desc5-time-f", "list5-time-f"); }
function open5_expect_F() { toggleDropdown("desc5-expect-f", "list5-expect-f"); }

// Favourite Position 6 (-f)
function open6_role_F()   { toggleDropdown("desc6-role-f", "list6-role-f"); }
function open6_skill_F()  { toggleDropdown("desc6-skill-f", "list6-skill-f"); }
function open6_time_F()   { toggleDropdown("desc6-time-f", "list6-time-f"); }
function open6_expect_F() { toggleDropdown("desc6-expect-f", "list6-expect-f"); }
