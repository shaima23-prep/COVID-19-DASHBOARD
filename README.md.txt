 COVID-19 Dashboard — Exploratory Data Analysis & Visualization

## Overview
An interactive data dashboard and exploratory data analysis (EDA) project based on global COVID-19 data. The project combines real-time API data with Python-based analysis to visualize trends, compare countries, and extract meaningful insights.

---

## What this project does
- Fetches real-time COVID-19 data from a public API  
- Cleans and structures data using Python (Pandas)  
- Creates derived metrics (death rate, recovery rate)  
- Visualizes data through interactive charts and maps  
- Performs exploratory data analysis (EDA) to identify trends  

---

## Charts produced
| Chart | Description |
|-------|-------------|
| `cases_chart` | Top 10 countries by confirmed cases |
| `deaths_chart` | Top 10 countries by total deaths |
| `death_rate_chart` | Countries with highest death rate (deaths / cases) |
| `trend_chart` | Global cases over the last 30 days |
| `map_visualization` | Geographic distribution of affected countries |

---

## Key findings
- Countries with the highest number of cases are not always those with the highest death rates  
- Death rates vary significantly across countries  
- Recovery rates are generally high globally  
- COVID-19 trends show clear evolution over time  

---

## How to run
Open the project locally:
```bash
index.html

##Tools used
HTML5, CSS3 (Bootstrap), JavaScript (ES6)
Chart.js (charts), Leaflet.js (map)
Python, Pandas, Matplotlib
REST API (disease.sh)

##Dataset source

https://disease.sh/