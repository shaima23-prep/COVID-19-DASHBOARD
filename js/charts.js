let casesChart, deathsChart, deathRateChart;

async function fetchAndUpdateCharts() {
  const loading = document.getElementById("loading");

  try {
    loading.textContent = "Loading data...";

    const response = await fetch('https://disease.sh/v3/covid-19/countries');
    const data = await response.json();

    const topCountries = data.sort((a, b) => b.cases - a.cases).slice(0, 10);

    const labels = topCountries.map(c => c.country);
    const cases = topCountries.map(c => c.cases);
    const deaths = topCountries.map(c => c.deaths);
    const deathRate = topCountries.map(c => (c.deaths / c.cases).toFixed(3));

    
    if (!casesChart) {
      casesChart = new Chart(document.getElementById("casesChart"), {
        type: "bar",
        data: {
          labels,
          datasets: [{
            label: "Cases",
            data: cases,
            backgroundColor: "rgba(75,192,192,0.6)"
          }]
        }
      });
    } else {
      casesChart.data.labels = labels;
      casesChart.data.datasets[0].data = cases;
      casesChart.update();
    }

   
    if (!deathsChart) {
      deathsChart = new Chart(document.getElementById("deathsChart"), {
        type: "bar",
        data: {
          labels,
          datasets: [{
            label: "Deaths",
            data: deaths,
            backgroundColor: "rgba(255,99,132,0.6)"
          }]
        }
      });
    } else {
      deathsChart.data.labels = labels;
      deathsChart.data.datasets[0].data = deaths;
      deathsChart.update();
    }

  
    if (!deathRateChart) {
      deathRateChart = new Chart(document.getElementById("deathRateChart"), {
        type: "bar",
        data: {
          labels,
          datasets: [{
            label: "Death Rate",
            data: deathRate,
            backgroundColor: "rgba(255,159,64,0.6)"
          }]
        }
      });
    } else {
      deathRateChart.data.labels = labels;
      deathRateChart.data.datasets[0].data = deathRate;
      deathRateChart.update();
    }

    loading.textContent = "";

  } catch (error) {
    console.error("Error fetching COVID data:", error);
    loading.textContent = "Failed to load data ❌";
  }
}



fetchAndUpdateCharts();
loadTrendChart();
setInterval(fetchAndUpdateCharts, 300000);