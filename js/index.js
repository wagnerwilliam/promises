
const myTable = document.getElementById('table')
const tableBody = document.getElementById("table-body");
const btn = document.getElementById('getProduts')
const getProdut = document.getElementById("getProdut")



async function fetchApi(url){
    return fetch(url)
    .then(response => response.json())
    .then(data => data )
    .catch(error => error)
}

// Fakestore Api
btn.addEventListener("click", async () =>{
    let response = await fetchApi('https://fakestoreapi.com/products')    
    const firstFive = response.slice(0, 5);
    firstFive.forEach(element => {
        const row = document.createElement('tr')
        row.innerHTML = `
        <td>${element.id}</td>
        <td>${element.title}</td>
        <td>${element.price}</td>
        <td>${element.description}</td>
        <td>${element.category}</td>
        `
        tableBody.appendChild(row)
    });
})

getProdut.addEventListener("click", async () => {
    let response = await fetchApi('https://fakestoreapi.com/products/1')
    const row = document.createElement('tr')
    row.innerHTML = `
    <td>${response.id}</td>
    <td>${response.title}</td>
    <td>${response.price}</td>
    <td>${response.description}</td>
    <td>${response.category}</td>
    `
    tableBody.appendChild(row)
})
