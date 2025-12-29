async function getWeatherAuto() {
  const box = document.getElementById("weatherBox");
  box.innerText = "Mengambil lokasi…";
  
  if (!navigator.geolocation) {
    box.innerText = "Perangkat tidak mendukung GPS.";
    return;
  }
  
  navigator.geolocation.getCurrentPosition(async (pos) => {
    const lat = pos.coords.latitude;
    const lon = pos.coords.longitude;
    
    box.innerText = "Mengambil data cuaca…";
    
    // Open-Meteo (gratis • tanpa API key)
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&timezone=auto`;
    
    try {
      const res = await fetch(url);
      const data = await res.json();
      
      const w = data.current_weather;
      
      box.innerHTML = `
        Lokasi: ${lat.toFixed(3)}, ${lon.toFixed(3)}<br>
        Suhu: ${w.temperature}°C<br>
        Angin: ${w.windspeed} km/jam<br>
        Kondisi: ${w.weathercode}
      `;
    } catch (e) {
      box.innerText = "Gagal mengambil data cuaca.";
    }
  }, () => {
    box.innerText = "Izin lokasi ditolak.";
  });
}