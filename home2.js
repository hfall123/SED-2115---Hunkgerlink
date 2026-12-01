async function loadpositions() {
    const list = document.getElementById("positionlist");

    try {
        const response = await fetch("http://localhost:3000/posts/");
        //if it doesnt sucseed, it lets the user know that somethign went wrong
        if (!response.ok) {
            console.log("couldnt get positiotns");
        }
        //gets the data from the api and assigns it a name
        const content = await response.json();
        list.innerHTML = "";

        //quick error message for if they havent put any info in yet
        if (content.length === 0) {
            console.log("nothing here");
            return;
        }

        //makes the friend card and fills it out with the information that the user gives
        content.forEach(function(pos) {
            const card = document.createElement("div");
            card.className = "position";
            
            const wrapper1 = document.createElement("div");
            const wrapper2 = document.createElement("div");
            const wrapper3 = document.createElement("div");
            const wrapper4 = document.createElement("div");

            const del = document.createElement("button");
            const edit = document.createElement("button");

            del.className= "del";
            edit.className = "edit";

            del.innerHTML = "Delete position";
            edit.innerHTML = "Edit position";

            del.onclick = async function(){
            //quick doubble check to make sure they didnt missclick
                if (!confirm("Delete this profile?")) return;

                //delete request to remove the profile.
                const result = await fetch("http://localhost:3000/posts/" + pos.id, {
                    method: "DELETE"
                });

                //checks if they actually want to delete it an dif they do, delete it
                if (result.ok) {
                    console.log("position deleted")
                } else {
                    console.log("couldnt delete position")
                }

                loadpositions();
            }

            wrapper1.innerHTML = `
            <div class = "description" id = "desc3-expect-f" onclick="open3_expect_F()">
                <span>role description</span>
            </div>
            `;
            wrapper2.innerHTML = `
            <div class = "description" id = "desc3-expect-f" onclick="open3_expect_F()">
                <span>skill requirements</span>
            </div>
            `;
            wrapper3.innerHTML = `
            <div class = "description" id = "desc3-expect-f" onclick="open3_expect_F()">
                <span>time commitment</span>
            </div>
            `;
            wrapper4.innerHTML = `
            <div class = "description" id = "desc3-expect-f" onclick="open3_expect_F()">
                <span>expected aquired skills</span>
            </div>
            `;

            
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

            //puts the info on the card
            wrapper1.querySelector(".description").append(skill);
            wrapper2.querySelector(".description").append(time);
            wrapper3.querySelector(".description").append(description);
            wrapper4.querySelector(".description").append(experiance);

            card.append(name, wrapper1, wrapper2, wrapper3, wrapper4, del, edit);
            list.appendChild(card);
        });
    } catch (error) {
        //throws an error message for if it cant connect to the server
        console.log("couldnt connect to server");
    }
}

//calls the function
loadpositions();
