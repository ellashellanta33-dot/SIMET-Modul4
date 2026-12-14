function perbaruiData() {
    fetch('/api/cuaca')
        .then(response => response.json())
        .then(data => {
            document.getElementById("suhu").innerText = data.suhu + "°C";
            document.getElementById("kelembaban").innerText = data.kelembaban + "%";
            document.getElementById("cuaca").innerText = data.cuaca;
        })
        .catch(error => console.error(error));
}
