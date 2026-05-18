// Popup saat website dibuka
alert("Selamat datang di Website Pribadi Saya!");

// Fungsi tombol
function salam() {
    alert("Halo, terima kasih sudah berkunjung 😊");
}

// Tahun otomatis di footer
document.addEventListener("DOMContentLoaded", function () {

    const footer = document.querySelector("footer p");

    const tahun = new Date().getFullYear();

    footer.innerHTML = "© Ayu Dirga - " + tahun;
});