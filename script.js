// 1. 'tangkap' tombol yang ada di HTML menggunakan ID-nya
const tombolTema = document.getElementById("tombol-tema");

// 2. Beri perintah: "Kalau tombol ini diklik, jalankan aksi berikut"
tombolTema.addEventListener("click", function() {
    
    // 3. Aksinya adalah: Tambah/hapus 'mode-gelap' pada seluruh halaman (body)
    document.body.classList.toggle("mode-gelap");
    
});