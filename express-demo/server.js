
var express = require('express');
var path = require('path');

var app = express();
var port = 3000;

// Exercise 12: Static Files
app.use(express.static(path.join(__dirname, 'public')));

// Exercise 10: Routing
app.get('/cuaca', (req, res) => {
    res.send('Informasi Cuaca Hari Ini');
});

app.get('/prakiraan', (req, res) => {
    res.send('Prakiraan Cuaca 7 Hari ke Depan');
});

app.post('/data', (req, res) => {
    res.send('Data cuaca berhasil dikirim.');
});

// Exercise 11: JSON
app.get('/json-cuaca', (req, res) => {
    var data = {
        lokasi: "Bandung",
        suhu: 24.5,
        kelembaban: 82,
        cuaca: "Hujan Ringan"
    };

    res.json(data);
});

app.get('/api/meteorologi', (req, res) => {
    res.json({
        suhu: [24, 25, 26, 27],
        kelembaban: [80, 82, 85, 87],
        curah_hujan: [5, 0, 12, 20]
    });
});

app.get('/api/meteorologi', (req, res) => {
    res.json({
        suhu: [24, 25, 26, 27],
        kelembaban: [80, 82, 85, 87],
        curah_hujan: [5, 0, 12, 20]
    });
});

app.get('/api/cuaca', (req, res) => {
    res.json({
        suhu: 28,
        kelembaban: 75,
        cuaca: "Berawan"
    });
});

app.get('/api/angin', (req, res) => {
    res.json({
        arah: "Timur Laut",
        kecepatan: 12
    });
});
app.get('/api/suhu-mingguan', (req, res) => {
    res.json({
        hari: ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"],
        suhu: [24, 25, 26, 25, 27, 28, 26]
    });
});

app.get('/api/prakiraan', (req, res) => {
    res.json({
        lokasi: "Bandung",
        prakiraan: [
            {
                hari: "Senin",
                suhu: 24,
                cuaca: "Cerah"
            },
            {
                hari: "Selasa",
                suhu: 25,
                cuaca: "Berawan"
            },
            {
                hari: "Rabu",
                suhu: 26,
                cuaca: "Hujan Ringan"
            }
        ]
    });
});

// Menjalankan server
app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});
