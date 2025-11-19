// Team Logos
// This object links the team name to the logo image file
const logos = {
    "Buffalo Bills": "logos/bills.png",
    "Miami Dolphins": "logos/dolphins.png",
    "New England Patriots": "logos/patriots.png",
    "New York Jets": "logos/jets.png",

    "Kansas City Chiefs": "logos/chiefs.png",
    "Los Angeles Chargers": "logos/chargers.png",
    "Denver Broncos": "logos/broncos.png",
    "Las Vegas Raiders": "logos/raiders.png",

    "Baltimore Ravens": "logos/ravens.png",
    "Cincinnati Bengals": "logos/bengals.png",
    "Cleveland Browns": "logos/browns.png",
    "Pittsburgh Steelers": "logos/steelers.png",

    "Houston Texans": "logos/texans.png",
    "Indianapolis Colts": "logos/colts.png",
    "Jacksonville Jaguars": "logos/jaguars.png",
    "Tennessee Titans": "logos/titans.png",

    "Dallas Cowboys": "logos/cowboys.png",
    "Philadelphia Eagles": "logos/eagles.png",
    "New York Giants": "logos/giants.png",
    "Washington Commanders": "logos/commanders.png",

    "Green Bay Packers": "logos/packers.png",
    "Chicago Bears": "logos/bears.png",
    "Minnesota Vikings": "logos/vikings.png",
    "Detroit Lions": "logos/lions.png",

    "San Francisco 49ers": "logos/49ers.png",
    "Seattle Seahawks": "logos/seahawks.png",
    "Arizona Cardinals": "logos/cardinals.png",
    "Los Angeles Rams": "logos/rams.png",

    "Atlanta Falcons": "logos/falcons.png",
    "Carolina Panthers": "logos/panthers.png",
    "New Orleans Saints": "logos/saints.png",
    "Tampa Bay Buccaneers": "logos/buccaneers.png"
};



// Team colors
// These colors will be used as the left border color of each card
const colors = {
    "Buffalo Bills": "#00338D",
    "Miami Dolphins": "#0091A0",
    "New England Patriots": "#002244",
    "New York Jets": "#125740",

    "Kansas City Chiefs": "#E31837",
    "Los Angeles Chargers": "#0080C6",
    "Denver Broncos": "#FB4F14",
    "Las Vegas Raiders": "#000000",

    "Baltimore Ravens": "#241773",
    "Cincinnati Bengals": "#FB4F14",
    "Cleveland Browns": "#311D00",
    "Pittsburgh Steelers": "#FFB612",

    "Houston Texans": "#03202F",
    "Indianapolis Colts": "#002C5F",
    "Jacksonville Jaguars": "#006778",
    "Tennessee Titans": "#4B92DB",

    "Dallas Cowboys": "#041E42",
    "Philadelphia Eagles": "#004C54",
    "New York Giants": "#0B2265",
    "Washington Commanders": "#5A1414",

    "Green Bay Packers": "#203731",
    "Chicago Bears": "#0B162A",
    "Minnesota Vikings": "#4F2683",
    "Detroit Lions": "#0076B6",

    "San Francisco 49ers": "#AA0000",
    "Seattle Seahawks": "#002244",
    "Arizona Cardinals": "#97233F",
    "Los Angeles Rams": "#003594",

    "Atlanta Falcons": "#A71930",
    "Carolina Panthers": "#0085CA",
    "New Orleans Saints": "#D3BC8D",
    "Tampa Bay Buccaneers": "#D50A0A"
};



// This fetches demo-scores.json
async function loadGames() {
    const container = document.getElementById("games");
    container.innerHTML = "Loading...";

    try {
        const response = await fetch("demo-scores.json");
        const data = await response.json();
        const games = data.games;

        container.innerHTML = ""; // clear loading text

        games.forEach(game => {
            // Determine color badge (LIVE, FINAL, etc.)
            let statusClass = "status-scheduled";
            if (game.status === "FINAL") statusClass = "status-final";
            if (game.status === "LIVE") statusClass = "status-live";

            // Create game card
            const card = document.createElement("div");
            card.classList.add("game-card");

            // Add team color border (home team color)
            card.style.borderLeft = `8px solid ${colors[game.homeTeam] || "#ccc"}`;

            // Build HTML for each card
            card.innerHTML = `
                <div class="status ${statusClass}">${game.status}</div>

                <div class="team">
                    <div class="team-left">
                        <img src="${logos[game.homeTeam]}" class="team-logo">
                        <span>${game.homeTeam}</span>
                    </div>
                    <strong>${game.homeScore}</strong>
                </div>

                <div class="team">
                    <div class="team-left">
                        <img src="${logos[game.awayTeam]}" class="team-logo">
                        <span>${game.awayTeam}</span>
                    </div>
                    <strong>${game.awayScore}</strong>
                </div>
            `;

            container.appendChild(card);
        });

    } catch (err) {
        console.error("Error loading demo data:", err);
        container.innerHTML = "<p>Failed to load data.</p>";
    }
}



// Run when the page loads
loadGames();
