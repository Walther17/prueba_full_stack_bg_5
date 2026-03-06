function getClimaTheSelect() {
    const selectElement = document.getElementById("select");
    selectElement.addEventListener("change", (event) => {
        const valor = selectElement.value;
        citySeleccionada = findElement(cities, valor);
        getClimaByAltAndLat(-2.25, -79.875)
    });

}


const findElement = (array, id) => {
    for (let i = 0; i < array.length; i++) {
        const element = array[i];
        if (element.id === id) {
            return element;
        }
    }
    return -1;
}


document.addEventListener("DOMContentLoaded", function () {
    //getClimaByAltAndLat(-2.25, -79.875)
    getClimaTheSelect();
});
let city = '';
let lat = 0;
let longi = 0;
let cities = [];
let citySeleccionada = {};
    
    function searchCities() {
        city = document.getElementById("city").value;
        if (city.trim() == "") {
            alert("Se debe ingresar un valor diferente de vacío, no se toleran espacios.");
            return;
        }
        getTop5Cities();
    }
    function getTop5Cities() {
        $.ajax({
            url: '/api/geocoding',
            method: 'GET',
            data: {
                city: city
            },
            success: function (resp) {
                console.log("resp: ", resp)
                if (resp == null) {
                    alert("No hay datos para esa ciudad!")
                    return;
                }
                cities.push(resp)
                console.log("cities: ", cities)
                renderCities(resp)
            },
            error: function (e) {
                console.error("error: ", e)
            }
        })
    }

function getClimaByAltAndLat(lat, longi) {
        $.ajax({
            url: '/api/geocoding/clima',
            method: 'GET',
            data: {
                lat: lat,
                longi: longi
            },
            success: function (resp) {
                console.log("resp: ", resp)
                renderClima(resp)
            },
            error: function (e) {
                console.error("error: ", e)
            }
        })
    }

    function renderClima(data) {
        let divClima = document.getElementById("containerClima");
        if (divClima.classList.contains("d-none")) {
            divClima.classList.remove("d-none");
        }

        if (divClima) {
            divClima.innerHTML = `<p>Temperatura actual: ${data.current.temperature_2m} ${data.current_units.temperature_2m} </p><br>
            <p>Velocidad del viento: ${data.current.wind_speed_10m} ${data.current_units.wind_speed_10m} </p><br>`;

            divClima.innerHTML = `<div class="card" style="width: 18rem;">
                <div class="card-body">
                    <h5 class="card-title">Clima</h5>
                    <h6 class="card-subtitle mb-2 text-muted">********</h6>
                    <p class="card-text">El clima está de la siguiente manera: </p>
                    <p>Temperatura actual: ${data.current.temperature_2m} ${data.current_units.temperature_2m} </p><br>
                    <p>Velocidad del viento: ${data.current.wind_speed_10m} ${data.current_units.wind_speed_10m} </p><br>
                    <a href="#" class="card-link">Card link</a>
                    <a href="#" class="card-link">Another link</a>
                </div>
            </div>`;
             
        } else {
            const option = document.createElement("option");
            option.value = 9999;
            option.textContent = `Ocurrió un error al consultar las cities top`;
            select.appendChild(option);
        }
}

    function renderCities(data) {
        let select = document.getElementById("select");
        if (select.classList.contains("d-none")) {
            select.classList.remove("d-none");
        }

        if (select) {
            select.innerHTML = "";

            data.forEach(x => {
                const option = document.createElement("option");
                option.value = x.id;
                option.textContent = `${x.id} - ${x.admin1}`;
                select.appendChild(option);
            });
            } else {
                const option = document.createElement("option");
                option.value = 9999;
                option.textContent = `Ocurrió un error al consultar las cities top`;
                select.appendChild(option);
        }
 }