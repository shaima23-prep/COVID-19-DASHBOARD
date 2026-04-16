

$(document).ready(function () {

  
  let table = $("#covidTable").DataTable({
    paging: true,
    searching: true,
    ordering: true,
  });

  
  $.ajax({
    url: "https://disease.sh/v3/covid-19/countries",
    method: "GET",
    dataType: "json",
    beforeSend: function () {
      $("#loading").text("Loading data...");
    }
  })
  .done(function (data) {

    $("#loading").text("");

    console.log("API returned:", data); 

   
    if (!Array.isArray(data)) {
      $("#loading").text("API returned invalid format.");
      return;
    }

    data.forEach(function (country) {

      console.log("Row:", country.country); 

      table.row.add([
        country.country,
        country.cases.toLocaleString(),
        country.deaths.toLocaleString(),
        country.recovered.toLocaleString()
      ]);
    });

    table.draw(); 
  })
  .fail(function (xhr, status, error) {
    $("#loading").text("Failed to fetch data: " + error);
  });
$("#regionFilter").on("change", function () {
    let selected = $(this).val();

    if (selected === "") {
      table.column(4).search("").draw(); 
    } else {
      table.column(4).search("^" + selected + "$", true, false).draw();
    }
  });
});
