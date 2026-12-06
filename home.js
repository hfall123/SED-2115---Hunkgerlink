function fullstar(star) {
    star.onclick = function() {

    if (cardF.style.display === "none") {

        cardF.style.display = "block";

        star.innerHTML = "<img src='photos/starfull.png' style='height:20px;width:20px;'>";

    } else {

        cardF.style.display = "none";

        star.innerHTML = "<img src='photos/star.png' style='height:20px;width:20px;'>";
    }
};
}


// DROPDOWN SELECTS on POSITION CARDS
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

async function loadpositions() {
    const list = document.getElementById("positionlist");

    try {
        const response = await fetch("/posts");
        //if it doesnt succeed, it lets the user know that something went wrong
        if (!response.ok) {
            console.log("couldnt get positiotns");
            return;
        }
        //gets the data from the api and assigns it a name
        const content = await response.json();
        list.innerHTML = "";

        //quick error message for if they havent put any info in yet
        if (content.length === 0) {
            console.log("nothing here");
            return;
        }

        //makes the position card and fills it out with the information that the user gives
        content.forEach(function(pos) {
            const favourites = document.getElementById("favourites");
            const card = document.createElement("div");
            card.className = "position";
            
            const wrapper1 = document.createElement("div");
            const wrapper2 = document.createElement("div");
            const wrapper3 = document.createElement("div");
            const wrapper4 = document.createElement("div");

            const apply = document.createElement("button");

            apply.className = "apply";
            apply.textContent = "Apply";
            apply.innerHTML = "<b>Apply</b>"

            apply.addEventListener("click", function() {
                window.location.assign("./apply.html");
            });

            const star = document.createElement("button");
            star.style.marginLeft = "auto";
            star.id = "star5";
            star.className = "star";

            star.innerHTML = "<img src='photos/star.png' style='height:20px; width:20px;'>";


            wrapper1.innerHTML = `
                <div class="dropdown-box">
                    <div class="description">
                        <span>Role Description</span>
                        <span class="arrow">▾</span>
                    </div>
                    <ul style="display:none; margin-top:8px; padding-left:24px;"></ul>
                </div>
            `;
            wrapper2.innerHTML = `
                <div class="dropdown-box">
                    <div class="description">
                        <span>Skill Requirements</span>
                        <span class="arrow">▾</span>
                    </div>
                    <ul style="display:none; margin-top:8px; padding-left:24px;"></ul>
                </div>
            `;
            wrapper3.innerHTML = `
                <div class="dropdown-box">
                    <div class="description">
                        <span>Time Commitment</span>
                        <span class="arrow">▾</span>
                    </div>
                    <ul style="display:none; margin-top:8px; padding-left:24px;"></ul>
                </div>
            `;
            wrapper4.innerHTML = `
                <div class="dropdown-box">
                    <div class="description">
                        <span>Expected Acquired Skills</span>
                        <span class="arrow">▾</span>
                    </div>
                    <ul style="display:none; margin-top:8px; padding-left:24px;"></ul>
                </div>
            `;
            const desc1 = "desc-" + pos.id + "-role";
            const desc2 = "desc-" + pos.id + "-skill";
            const desc3 = "desc-" + pos.id + "-time";
            const desc4 = "desc-" + pos.id + "-expect";

            const list1 = "list-" + pos.id + "-role";
            const list2 = "list-" + pos.id + "-skill";
            const list3 = "list-" + pos.id + "-time";
            const list4 = "list-" + pos.id + "-expect";

            const descriptions = [
                [wrapper1, desc1, list1],
                [wrapper2, desc2, list2],
                [wrapper3, desc3, list3],
                [wrapper4, desc4, list4]
            ];

            [wrapper1, wrapper2, wrapper3, wrapper4].forEach(function(wrapper) {
                const header = wrapper.querySelector(".description");
                const contentList = wrapper.querySelector("ul");

                header.onclick = function() {
                    if (contentList.style.display === "none") {
                        contentList.style.display = "block";
                        header.classList.add("open");
                    } else {
                        contentList.style.display = "none";
                        header.classList.remove("open");
                    }
                };
            });

            
            const name = document.createElement("h2");
            name.textContent = pos.name;
            const skill = document.createElement("p");
            skill.textContent = pos.skill;
            const time = document.createElement("p");
            time.textContent = pos.time;
            const description = document.createElement("p");
            description.textContent = pos.description;
            const experiance = document.createElement("p");
            experiance.textContent = pos.experiance;
            
            

            const info = document.createElement("p");

            //puts the info on the position cards
            wrapper1.querySelector("ul").textContent = pos.description;
            wrapper2.querySelector("ul").textContent = pos.skill;
            wrapper3.querySelector("ul").textContent = pos.time;
            wrapper4.querySelector("ul").textContent = pos.experiance;

            const header = document.createElement("div");
            header.className = "position-header";

            header.append(name, star);
            card.append(header, wrapper1, wrapper2, wrapper3, wrapper4, apply);
            list.appendChild(card);
            // Create a copy for the favourites section
            const cardF = card.cloneNode(true);

            const applyF = cardF.querySelector(".apply");

            applyF.className = "apply";
            applyF.innerHTML = "<b>Apply</b>";

            applyF.addEventListener("click", function() {
                window.location.assign("./apply.html");
            });

            const dropdowns = cardF.querySelectorAll(".description");

            dropdowns.forEach(function(header) {
                header.onclick = function() {
                    const content = header.nextElementSibling;

                    if (content.style.display === "none") {
                        content.style.display = "block";
                        header.classList.add("open");
                    } else {
                        content.style.display = "none";
                        header.classList.remove("open");
                    }
                };
            });

            cardF.style.display = "none";

            // Add the copy to the favourites section
            favourites.appendChild(cardF);

            const starF = cardF.querySelector(".star");
            starF.innerHTML = "<img src='photos/starfull.png' style='height:20px; width:20px;'>";

            starF.onclick = function() {
                // Hides the favourite card
                cardF.style.display = "none";
                // Resets the original star
                star.innerHTML = "<img src='photos/star.png' style='height:20px;width:20px;'>";
                // Resets the favourite star
                starF.innerHTML = "<img src='photos/star.png' style='height:20px;width:20px;'>";
            };

            star.onclick = function() {
                if (cardF.style.display === "none") {
                    cardF.style.display = "block";
                    star.innerHTML = "<img src='photos/starfull.png' style='height:20px;width:20px;'>";

                } else {
                    cardF.style.display = "none";
                    star.innerHTML = "<img src='photos/star.png' style='height:20px;width:20px;'>";
                }
            };
        });
    } catch (error) {
        //throws an error message if it cant connect to the server
        console.log("couldnt connect to server");
    }
}
//calls the function to display the positions
loadpositions();
