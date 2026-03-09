function sendWA() {
    const name = document.getElementById('username').value;
    const waUser = document.getElementById('whatsapp_user').value;
    const layanan = document.getElementById('layanan').value;
    
    if (name.trim() === "" || waUser.trim() === "" || layanan === "") {
        alert("Mohon lengkapi Nama, No WA, dan Pilih Layanan!");
        return;
    }

    const adminWA = "6283179325455"; 
    
    const message = `Halo Admin Joki eFootball,%0A%0A` +
                    `*DATA PESANAN*%0A` +
                    `----------------------------%0A` +
                    `👤 Nama: ${name}%0A` +
                    `📱 No. WA: ${waUser}%0A` +
                    `🎮 Layanan: *${layanan}*%0A` +
                    `----------------------------%0A%0A` +
                    `Saya ingin segera memproses pesanan ini. Mohon instruksi selanjutnya.`;
    
    window.location.href = `whatsapp://send?phone=${adminWA}&text=${message}`;
    
    setTimeout(() => {
        window.open(`https://wa.me/${adminWA}?text=${message}`, '_blank');
    }, 1000);
}

function payDana() {

    const nomorDana = "083179325455";
    const layanan = document.getElementById("layanan").value;

    if (layanan === "") {
        alert("Pilih layanan terlebih dahulu!");
        return;
    }

    let harga = layanan.match(/\d[\d\.]*/g);
    harga = harga ? harga[harga.length - 1].replace(/\./g, "") : "";

    let linkDana = `https://link.dana.id/minta?phone=${nomorDana}&amount=${harga}`;

    window.location.href = linkDana;
}