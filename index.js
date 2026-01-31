const express = require('express');
const path = require('path');
const app = express();

// Setting view engine EJS
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Static file (gambar, css, js)
app.use(express.static(path.join(__dirname, 'publik')));

// ROUTES
app.get('/', (req, res) => { 
  res.render('index'); 
});

app.get('/sejarah', (req, res) => { 
  res.render('sejarah'); 
});

app.get('/visi-misi', (req, res) => { 
  res.render('visi-misi');   
});

app.get('/struktur-tupoksi', (req, res) => { 
  res.render('struktur'); 
});

app.get('/layanan', (req, res) => { 
  res.render('layanan'); 
});

app.get('/berita', (req, res) => { 
  res.render('berita'); 
});

app.get('/hubungi-kami', (req, res) => { 
  res.render('hubungi'); 
});

app.get('/galeri-foto', (req, res) => {
  res.render('galeri-foto'); // galeri-foto.ejs
});

app.get('/galeri-video', (req, res) => {
  res.render('galeri-video'); // galeri-video.ejs
});

app.get('/galeri/kunjungan-kerja', (req, res) => {
  res.render('galeri/kunjungan-kerja');
});

app.get('/galeri/apel-diskominfo', (req, res) => {
  res.render('galeri/apel-diskominfo');
});

app.get('/galeri/pawai', (req, res) => {
  res.render('galeri/pawai');
});

app.get('/galeri/112-cianjur', (req, res) => {
  res.render('galeri/112-cianjur');
});

app.get("/detail-berita/berita1", (req, res) => {
  res.render("detail-berita/berita1");
});

app.get("/detail-berita/berita2", (req, res) => {
  res.render("detail-berita/berita2");
});

app.get("/detail-berita/berita3", (req, res) => {
  res.render("detail-berita/berita3");
});

app.get("/detail-berita/berita4", (req, res) => {
  res.render("detail-berita/berita4");
});

app.get("/detail-berita/berita5", (req, res) => {
  res.render("detail-berita/berita5");
});

app.get("/detail-berita/berita6", (req, res) => {
  res.render("detail-berita/berita6");
});

app.get('/pengumuman', (req, res) => { 
  res.render('pengumuman'); 
});

app.get('/artikel', (req, res) => { 
  res.render('artikel'); 
});

app.get('/agenda', (req, res) => { 
  res.render('agenda'); 
});

// Jalankan server
app.listen(3000, '0.0.0.0', () => {
  console.log('✅ Aplikasi berjalan di http://localhost:3000');
});

