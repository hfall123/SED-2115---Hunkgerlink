async function loadpositions() {
    const list = document.getElementById("positionlist");

    try {
        const response = await fetch("http://localhost:3000/posts/");
        //if it doesnt sucseed, it lets the user know that somethign went wrong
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

            let nameInput, skillInput, timeInput, descInput, expInput;
           edit.onclick = async function() {
    //     // If we're not editing yet, turn the information into input fields
    //     if (edit.textContent === "Edit position") {

    //         nameInput = document.createElement("input");
    //         nameInput.value = pos.name;

    //         descInput = document.createElement("textarea");
    //         descInput.value = pos.description;

    //         skillInput = document.createElement("textarea");
    //         skillInput.value = pos.skill;

    //         timeInput = document.createElement("textarea");
    //         timeInput.value = pos.time;

    //         expInput = document.createElement("textarea");
    //         expInput.value = pos.experiance;

    //         // Replace each row's <p> with its matching editable field
    //         name.replaceWith(nameInput);
    //         wrapper1.querySelector(".description").querySelector("p").replaceWith(descInput);
    //         wrapper2.querySelector(".description").querySelector("p").replaceWith(skillInput);
    //         wrapper3.querySelector(".description").querySelector("p").replaceWith(timeInput);
    //         wrapper4.querySelector(".description").querySelector("p").replaceWith(expInput);

    //         edit.textContent = "Save changes";

    //     } else {
    //         // PUT request to update this specific position using pos.id
    //         const response = await fetch("http://localhost:3000/posts/" + pos.id, {
    //             method: "PUT",
    //             headers: { "Content-Type": "application/json" },
    //             body: JSON.stringify({
    //                 name: nameInput.value.trim(),
    //                 skill: skillInput.value.trim(),
    //                 time: timeInput.value.trim(),
    //                 description: descInput.value.trim(),
    //                 experiance: expInput.value.trim()
    //             })
    //         });

    //         if (response.ok) {
    //             loadpositions();
    //         } else {
    //             console.log("Could not update position");
    //         }
    //     }
    // };

    edit.onclick = async function() {
    // If we're not editing yet, turn the information into input fields
    if (edit.textContent === "Edit position") {

        nameInput = document.createElement("input");
        nameInput.value = pos.name;

        descInput = document.createElement("textarea");
        descInput.value = pos.description;

        skillInput = document.createElement("textarea");
        skillInput.value = pos.skill;

        timeInput = document.createElement("textarea");
        timeInput.value = pos.time;

        expInput = document.createElement("textarea");
        expInput.value = pos.experiance;

        // Replace each row's <p> with its matching editable field
        name.replaceWith(nameInput);
        wrapper1.querySelector(".description").querySelector("p").replaceWith(descInput);
        wrapper2.querySelector(".description").querySelector("p").replaceWith(skillInput);
        wrapper3.querySelector(".description").querySelector("p").replaceWith(timeInput);
        wrapper4.querySelector(".description").querySelector("p").replaceWith(expInput);

        edit.textContent = "Save changes";

    } else {
        // PUT request to update this specific position using pos.id
        const response = await fetch("http://localhost:3000/posts/" + pos.id, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: nameInput.value.trim(),
                skill: skillInput.value.trim(),
                time: timeInput.value.trim(),
                description: descInput.value.trim(),
                experiance: expInput.value.trim()
            })
        });

        if (response.ok) {
            loadpositions();
        } else {
            console.log("Could not update position");
        }
    }
};
}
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
            <div class = "description" id = "desc3-expect-f" >
                <span>role description</span>
            </div>
            `;
            wrapper2.innerHTML = `
            <div class = "description" id = "desc3-expect-f" >
                <span>skill requirements</span>
            </div>
            `;
            wrapper3.innerHTML = `
            <div class = "description" id = "desc3-expect-f">
                <span>time commitment</span>
            </div>
            `;
            wrapper4.innerHTML = `
            <div class = "description" id = "desc3-expect-f">
                <span>expected acquired skills</span>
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
