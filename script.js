//=======================
// clock
//=======================
function updateClock() {
  const now = new Date();
  
  // Format hours, minutes, and seconds to always show two digits (e.g., 09:05:02)
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  
  // Update the HTML element
  const clockElement = document.getElementById('clock');
  if (clockElement) {
    clockElement.textContent = `${hours}:${minutes}:${seconds}`;
  }
}

// Run immediately so there is no 1-second delay on page load
updateClock();

// Update the time every 1000 milliseconds (1 second)
setInterval(updateClock, 1000);

//=====================================
// ROVER DATA 
//=====================================
const rovers = [
    {id: "R-01", Zone:"Library", status:"Online", battery:92, temerature:34},
    {id: "R-02", Zone:"Admin Block", status:"Online", battery:90, temerature:34},
    {id: "R-03", Zone:"R&D Block", status:"Online", battery:85, temerature:34},
    {id: "R-04", Zone:"Hostel Gate", status:"Online", battery:97, temerature:34},
    {id: "R-05", Zone:"Food Court", status:"Online", battery:98, temerature:34},
    {id: "R-06", Zone:"Sports Area", status:"Online", battery:86, temerature:34},
];
function updateDashboard()
{
 //=====================================
// Change Online Count
//=====================================
const online = rovers.filter(rover => rover.status === "Online").length;
const onlineCount = document.getElementById("online-count");
onlineCount.textContent = online + "/" + rovers.length;   
}
updateDashboard();