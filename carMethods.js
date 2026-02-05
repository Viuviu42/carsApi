function Tabla(element){
    const table = document.getElementById("table")
                const cardDiv = document.createElement('div')
                cardDiv.classList.add("col-sm-12")
                cardDiv.classList.add("col-md-4")
                cardDiv.classList.add("col-lg-3")
                cardDiv.classList.add("card")
                const cardheadDiv = document.createElement('div')
                cardheadDiv.classList.add("card-header")



                cardheadDiv.innerHTML = `<h1>${element.model}</h1>`

                const cardbodyDiv = document.createElement('div')
                cardbodyDiv.classList.add("card-body")
                cardbodyDiv.innerHTML = `<p>Cég: ${element.brand}</p>`
                cardbodyDiv.innerHTML += `<p>Készítési éve: ${element.year}</p>`


                const cardfooterDiv = document.createElement('div')
                cardfooterDiv.classList.add("card-footer")
                cardfooterDiv.innerHTML = `<p>${element.id}</p>`

                cardDiv.appendChild(cardheadDiv)
                cardDiv.appendChild(cardbodyDiv)
                cardDiv.appendChild(cardfooterDiv)
                table.appendChild(cardDiv)
}

function TablaBetolt(){
    fetch('https://surveys-5jvt.onrender.com/api/cars/')
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok')
            }
            return response.json();
        })
        .then(cars => {
            console.log(cars)
            cars.forEach(element => {
                Tabla(element)
            });

        })
        .catch(error => console.error(error))
}

function AutoFeltolt(mod, ev, marka){
    fetch('https://surveys-5jvt.onrender.com/api/cars/',{
        method: "POST",
        body: JSON.stringify({
            model: mod,
            brand: marka,
            year: ev
        }),
        headers: {
            "Content-type":"application/json; charset=UTF-8"
        }
    })
    .then(response => response.json())
    .then(element => {
        Tabla(element)
    })
    .catch(error => console.error(error))
}