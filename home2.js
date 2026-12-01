
async function loadpositions() {
    const list = document.getElementById("positionlist");

    try {
        const response = await fetch("http://localhost:3000/posts");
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
            card.display ="flex"
            

            const name = document.createElement("h2");
            name.textContent = pos.name;
            const skill = document.createElement("h2");
            skill.textContent = pos.skill;
            const description = document.createElement("h2");
            description.textContent = pos.description;
            const experiance = document.createElement("h2");
            experiance.textContent = pos.experiance;
            
            

            const info = document.createElement("p");

            //puts the info on the card
            card.append(name, skill, description, experiance);
            list.appendChild(card);
        });
    } catch (error) {
        //throws an error message for if it cant connect to the server
        console.log("couldnt connect to server");
    }
}

//calls the function
loadpositions();