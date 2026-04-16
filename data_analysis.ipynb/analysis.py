import requests
import pandas as pd

url = "https://disease.sh/v3/covid-19/countries"
response = requests.get(url)
data = response.json()
df = pd.DataFrame(data)
df = df[[
    "country",
    "cases",
    "deaths",
    "recovered",
    "population",
]]
df["deaths_rate"] = df["deaths"] / df["cases"]
df["recovery_rate"] = df["recovered"]/df["cases"]

df = df.sort_values(by="cases", ascending=False)


df.to_csv("cleaned_data.csv" , index=False)
print("Data cleaned and saved ✅")