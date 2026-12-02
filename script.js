const rovers = [
    { id: "R-01", zone: "Library", status: "Online", battery: 92, temperature: 32, sonar: 120, speed: 1.2, distance: 2.4 },
    { id: "R-02", zone: "ADMIN BLOCK", status: "Online", battery: 78, temperature: 35, sonar: 95, speed: 0.9, distance: 1.8 },
    { id: "R-03", zone: "R&D BLOCK", status: "Online", battery: 65, temperature: 38, sonar: 140, speed: 1.5, distance: 3.1 },
    { id: "R-04", zone: "HOSTEL GATE", status: "Online", battery: 84, temperature: 33, sonar: 110, speed: 1.1, distance: 2.4 },
    { id: "R-05", zone: "FOOD COURT", status: "Online", battery: 48, temperature: 41, sonar: 75, speed: 0.7, distance: 1.5 },
    { id: "R-06", zone: "SPORTS AREANA", status: "Online", battery: 89, temperature: 40, sonar: 160, speed: 1.3, distance: 2.8 },
];

let selectedRover = rovers[0];
let historyData = [];

function updateDashboard() {
    renderFleet();
}

function renderFleet() {
    const search = document.getElementById("search-input").value.toLowerCase();
    const body = document.getElementById("rover-table-body");
    body.innerHTML = "";

    const filteredRovers = rovers.filter(rover => 
        rover.id.toLowerCase().includes(search) || 
        rover.zone.toLowerCase().includes(search)
    );

    if (filteredRovers.length > 0) {
        if (search !== "" || !filteredRovers.some(r => r.id === selectedRover.id)) {
            selectedRover = filteredRovers[0];
        }
    }

    filteredRovers.forEach(rover => {
        const row = document.createElement("tr");
        
        if (rover.id === selectedRover.id) {
            row.classList.add("selected-row");
        }
        
        row.innerHTML = `
            <td>${rover.id}</td>
            <td>${rover.zone}</td>
            <td><span style="color: #22c55e; font-weight: 500;">${rover.status}</span></td>
            <td>${rover.battery.toFixed(0)}%</td>
            <td>${rover.temperature.toFixed(1)}°C</td>
            <td>${rover.sonar.toFixed(0)} cm</td>
            <td>${rover.speed.toFixed(1)} m/s</td>
        `;
        
        row.addEventListener("click", () => {
            selectedRover = rover;
            updateDashboard();
        });
        
        body.appendChild(row);
    });

    const online = rovers.filter(r => r.status === "Online").length;
    const averageBattery = rovers.reduce((sum, r) => sum + r.battery, 0) / rovers.length;
    const distance = rovers.reduce((sum, r) => sum + r.distance, 0);

    document.getElementById("online-count").textContent = online + " / " + rovers.length;
    document.getElementById("average-battery").textContent = averageBattery.toFixed(1) + "%";
    document.getElementById("distance").textContent = distance.toFixed(1) + " km";
}

function updateClock() {
    document.getElementById("clock").textContent = new Date().toLocaleTimeString();
}

document.getElementById("search-input").addEventListener("input", updateDashboard);

const roverSearch = document.getElementById("rover-search");
if (roverSearch) {
    roverSearch.addEventListener("input", updateDashboard);
}

window.addEventListener("DOMContentLoaded", () => {
    updateDashboard();
});

updateClock();
setInterval(updateClock, 1000);