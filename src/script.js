const locations = [
    { city: "Jakarta", zone: "Asia/Jakarta" },
    { city: "Kuala Lumpur", zone: "Asia/Kuala_Lumpur" },
    { city: "Selangor", zone: "Asia/Kuala_Lumpur" },
    { city: "Johor Bahru", zone: "Asia/Kuala_Lumpur" },
    { city: "New York", zone: "America/New_York" },
    { city: "Brazil (Brasília)", zone: "America/Sao_Paulo" },
    { city: "Spanyol (Madrid)", zone: "Europe/Madrid" },
    { city: "Portugal (Lisbon)", zone: "Europe/Lisbon" }
];

function updateClocks() {
    const container = document.querySelector('.clock-container');
    container.innerHTML = ''; // Reset kontainer

    locations.forEach(loc => {
        const now = new Date();
        
        // Mengambil string waktu sesuai zona
        const timeString = now.toLocaleTimeString('en-GB', { 
            timeZone: loc.zone, 
            hour12: false 
        });

        // Mengambil string tanggal
        const dateString = now.toLocaleDateString('id-ID', {
            timeZone: loc.zone,
            weekday: 'long',
            day: 'numeric',
            month: 'long'
        });

        // Membuat elemen kartu
        const card = document.createElement('div');
        card.className = 'clock-card';
        card.innerHTML = `
            <div class="city-name">${loc.city}</div>
            <div class="time">${timeString}</div>
            <div class="date">${dateString}</div>
        `;
        container.appendChild(card);
    });
}

// Update setiap 1 detik
setInterval(updateClocks, 1000);

// Jalankan pertama kali saat halaman dibuka
updateClocks();