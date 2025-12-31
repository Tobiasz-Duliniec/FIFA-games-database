function findCountry(country){
    fetch('http://127.0.0.1:3000/matches/' + country)
    .then(response => response.json())
    .then(response => fillMatchTable(response));
}

function createTableElement(match){
    matchElement = document.createElement("div");
	matchElement.setAttribute('class', 'matchInfo');
	matchElement.setAttribute('id', match['_id']);
    
	countryA = document.createElement("p");
    countryA.innerText = "Country A: " + match["countryA"];
    countryA_score = document.createElement("p");
    countryA_score.innerText = "Country A goals: " + match["countryA_goals"];
    countryB = document.createElement("p");
    countryB.innerText = "Country B: " + match["countryB"];
    countryB_score = document.createElement("p");
    countryB_score.innerText = "Country B goals: " + match["countryB_goals"];
    date = document.createElement("p");
    date.innerText = "Date: " + match["date"];
	delete_button = document.createElement("button");
	delete_button.innerText = "Delete"
	delete_button.setAttribute("onclick", "deleteMatch(\"" + match["_id"] + "\")");
    
    matchElement.appendChild(countryA);
    matchElement.appendChild(countryA_score);
    matchElement.appendChild(countryB);
    matchElement.appendChild(countryB_score);
    matchElement.appendChild(date);
	matchElement.appendChild(delete_button);

    return matchElement;
}

function addElementToMatchTable(match){
    table = document.getElementById("matches");
    table.appendChild(createTableElement(match));
}

function fillMatchTable(matchInfo){
    table = document.getElementById("matches");
    while(table.hasChildNodes()){
        table.removeChild(table.firstChild);
    }
    matchInfo.forEach( (match) => { addElementToMatchTable(match) } );
}

function gettAllMatches(){
    return fetch('http://127.0.0.1:3000/matches')
    .then(response => response.json())
}

function deleteMatch(matchId){
	fetch('http://127.0.0.1:3000/matches/' + matchId, {
		method: 'DELETE'})
	.then(response => response.json())
	.then(response => {
		if(response["deletedCount"] === 1){
			document.getElementById(matchId).remove();
		}else{
			alert("Error");
		}
	});
}

function sendData(){
    match_info = {}
    match_info.date = document.getElementById("date").value;
    match_info.countryA = document.getElementById("country_1").value;
    match_info.countryA_goals = parseInt(document.getElementById("country_1_goals").value);
    match_info.countryB = document.getElementById("country_2").value;
    match_info.countryB_goals = parseInt(document.getElementById("country_2_goals").value);
    console.log(JSON.stringify(match_info));
	fetch('http://127.0.0.1:3000/matches', {
        method: 'POST',
        body: JSON.stringify(match_info),
        headers: {'Content-Type': 'application/json'}})
    .then(response => response.json() )
    .then(response => addElementToMatchTable(response) );
}

gettAllMatches().then( response => fillMatchTable(response) );
