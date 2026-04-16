
async function loadSummary() {
  try {
    const response = await fetch("https://disease.sh/v3/covid-19/all");
    const data = await response.json();

    document.getElementById("totalCases").textContent = data.cases.toLocaleString();
    document.getElementById("totalDeaths").textContent = data.deaths.toLocaleString();
    document.getElementById("totalRecovered").textContent = data.recovered.toLocaleString();
    document.getElementById("totalCountries").textContent = data.affectedCountries;
  } catch (error) {
    console.error("Error loading summary:", error);
  }
}

loadSummary();


  const map = L.map('world-map').setView([20, 0], 2);

 
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 5,
    attribution: '© OpenStreetMap'
  }).addTo(map);

  
  fetch('https://disease.sh/v3/covid-19/countries')
    .then(response => response.json())
    .then(data => {
        
        const topCountries = data.sort((a, b) => b.cases - a.cases).slice(0, 10);

        topCountries.forEach(country => {
            const lat = country.countryInfo.lat;
            const long = country.countryInfo.long;
            const cases = country.cases.toLocaleString();
            const deaths = country.deaths.toLocaleString();

            L.marker([lat, long])
             .addTo(map)
             .bindPopup(`<b>${country.country}</b><br>Cases: ${cases}<br>Deaths: ${deaths}`);
        });
    })
    .catch(error => console.error('Error fetching data:', error));

