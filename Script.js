
// Keranjang kososng
let keranjang = [];
const modal = document.getElementById('modal');

// MENANGKAP SEMUA TOMBOL "MASUKAN KE PESAN"
document.querySelectorAll('.pesan').forEach(tombol => {
  tombol.addEventListener('click', function () {
    // MENGAMBIL NAMA MASAKAN
    const nama = this.closest('.card').querySelector('h3').textContent.trim();

    // NAMBAH ITEM DAN MISALKAN UDAH ADA +1
    const itemAda = keranjang.find(item => item.nama === nama);
    if (itemAda) {
      itemAda.qty += 1;
    } else {
      keranjang.push({ nama, qty: 1 });
    }

    // UPDATE ANGKA NAVBAR
    updateNavbar();

    // TEKS BERUBAH BENTAR ABIS DI
    const teksAsli = this.textContent;
    this.textContent = "✓ Masuk";
    setTimeout(() => this.textContent = teksAsli, 500);
  });
});

// MENGUBAH TULISAN MERAH DI TOMBOL PESANAN SAYA
function updateNavbar() {
  const totalPorsi = keranjang.reduce((total, item) => total + item.qty, 0);
  document.getElementById('jumlah').textContent = totalPorsi;
}

// 3. Buka pop-up daftar pesanan saat tombol di navbar diklik
function bukaKeranjang() {
  const list = document.getElementById('list-pesanan');

  if (keranjang.length === 0) {
    list.innerHTML = `<li class="text-slate-400 text-center py-2">Belum ada pesanan</li>`;
  } else {
    list.innerHTML = keranjang.map((item, index) => `
      <li class="flex justify-between items-center">
        <span class="font-semibold">${item.nama} (${item.qty}x)</span>
        <button onclick="hapusItem(${index})" class="text-red-500 text-sm font-bold cursor-pointer">Hapus</button>
      </li>
    `).join('');
  }

  modal.showModal();
}

// 4. Hapus item dari daftar pesanan
function hapusItem(index) {
  keranjang.splice(index, 1);
  updateNavbar();
  bukaKeranjang(); // Render ulang isi pop-up
}

// 5. Generate kode pesanan untuk ditunjukkan ke kasir
function buatKode() {
  if (keranjang.length === 0) return alert('Pilih masakan dulu ya!');

  const kodeUnik = 'IBU-' + Math.floor(1000 + Math.random() * 9000);
  const rincian = keranjang.map(item => `- ${item.nama} (${item.qty}x)`).join('\n');

  alert(`PESANAN BERHASIL!\nTunjukkan ke kasir:\n\nKode: ${kodeUnik}\n\nDaftar:\n${rincian}`);

  // Reset keranjang kembali ke 0
  keranjang = [];
  updateNavbar();
  modal.close();
}
