const NOMOR_WA = "6282371803447";

let daftarBarang = [
  {
    kode: "SKN-001",
    nama: "Facial Wash Brightening",
    kategori: "Pembersih & Toner",
    stok: 6,
    satuan: "botol",
    min: 15,
  },
  {
    kode: "SKN-002",
    nama: "Hydrating Toner Centella",
    kategori: "Pembersih & Toner",
    stok: 28,
    satuan: "botol",
    min: 12,
  },
  {
    kode: "SKN-003",
    nama: "Niacinamide 10% Serum",
    kategori: "Serum & Perawatan",
    stok: 0,
    satuan: "botol",
    min: 10,
  },
  {
    kode: "SKN-004",
    nama: "Sunscreen SPF 50 PA++++",
    kategori: "Perlindungan & Pelembap",
    stok: 5,
    satuan: "tube",
    min: 10,
  },
  {
    kode: "SKN-005",
    nama: "Ceramide Barrier Moisturizer",
    kategori: "Perlindungan & Pelembap",
    stok: 22,
    satuan: "jar",
    min: 10,
  },
  {
    kode: "SKN-006",
    nama: "Micellar Water Gentle",
    kategori: "Pembersih & Toner",
    stok: 18,
    satuan: "botol",
    min: 8,
  },
  {
    kode: "KMS-001",
    nama: "Bubble Wrap Roll",
    kategori: "Kemasan",
    stok: 2,
    satuan: "roll",
    min: 5,
  },
  {
    kode: "KMS-002",
    nama: "Box Kardus Packing",
    kategori: "Kemasan",
    stok: 85,
    satuan: "pcs",
    min: 30,
  },
];

// Modal Tambah Produk
function bukaFormTambah() {
  document.getElementById("modalTambah").style.display = "flex";
}

function tutupFormTambah() {
  document.getElementById("modalTambah").style.display = "none";
}

function tambahProdukBaru(event) {
  event.preventDefault();
  const kode = document.getElementById("inputKode").value.trim();
  const nama = document.getElementById("inputNama").value.trim();
  const kategori = document.getElementById("inputKategori").value;
  const stok = parseInt(document.getElementById("inputStok").value);
  const satuan = document.getElementById("inputSatuan").value.trim();
  const min = parseInt(document.getElementById("inputMin").value);

  if (daftarBarang.some((b) => b.kode.toLowerCase() === kode.toLowerCase())) {
    alert(`Kode barang "${kode}" sudah ada di sistem!`);
    return;
  }

  daftarBarang.push({ kode, nama, kategori, stok, satuan, min });
  document.getElementById("formTambahProduk").reset();
  tutupFormTambah();
  renderTabel();
  alert(`Produk "${nama}" berhasil ditambahkan!`);
}

// Modal Edit Nama Produk
function bukaFormEdit(kodeBarang) {
  const item = daftarBarang.find((b) => b.kode === kodeBarang);
  if (!item) return;

  document.getElementById("editKodeAsli").value = item.kode;
  document.getElementById("editNama").value = item.nama;
  document.getElementById("modalEdit").style.display = "flex";
}

function tutupFormEdit() {
  document.getElementById("modalEdit").style.display = "none";
}

function simpanEditProduk(event) {
  event.preventDefault();
  const kode = document.getElementById("editKodeAsli").value;
  const namaBaru = document.getElementById("editNama").value.trim();

  const item = daftarBarang.find((b) => b.kode === kode);
  if (item) {
    item.nama = namaBaru;
  }

  tutupFormEdit();
  renderTabel();
  alert("Nama produk berhasil diperbarui!");
}

// Fitur Hapus Produk
function hapusProduk(kodeBarang) {
  const item = daftarBarang.find((b) => b.kode === kodeBarang);
  if (
    confirm(
      `Apakah Anda yakin ingin menghapus produk "${item.nama}" (${item.kode}) dari daftar?`,
    )
  ) {
    daftarBarang = daftarBarang.filter((b) => b.kode !== kodeBarang);
    renderTabel();
  }
}

// Cek Status Stok
function cekStatus(barang) {
  if (barang.stok <= 0) {
    return { label: "HABIS", className: "status-habis" };
  }
  if (barang.stok <= barang.min) {
    return { label: "HAMPIR HABIS", className: "status-hampir" };
  }
  return { label: "AMAN", className: "status-aman" };
}

// Ubah Stok (+ / -)
function ubahStok(kodeBarang, perubahan) {
  const item = daftarBarang.find((b) => b.kode === kodeBarang);
  if (item) {
    item.stok = Math.max(0, item.stok + perubahan);
    renderTabel();
  }
}

// Banner Peringatan
function updateBannerPeringatan() {
  const perluRestok = daftarBarang.filter((b) => cekStatus(b).label !== "AMAN");
  const banner = document.getElementById("alert-banner");
  const heroCounter = document.getElementById("hero-alert-count");
  const heroTotalSku = document.getElementById("hero-total-sku");

  if (heroCounter) heroCounter.textContent = `${perluRestok.length} Produk`;
  if (heroTotalSku) heroTotalSku.textContent = `${daftarBarang.length} Produk`;

  if (perluRestok.length > 0) {
    banner.className = "alert-banner danger";
    banner.innerHTML = `⚠️ <span>Perhatian: Ada <strong>${perluRestok.length} produk</strong> yang stoknya menipis atau habis, segera restok!</span>`;
  } else {
    banner.className = "alert-banner safe";
    banner.innerHTML = `✅ <span>Semua stok produk skincare dalam kondisi <strong>AMAN</strong>.</span>`;
  }
}

// Render Tabel
function renderTabel() {
  const tbody = document.getElementById("tabelStokBody");
  const kataKunci = document.getElementById("searchInput").value.toLowerCase();
  const kategoriDipilih = document.getElementById("categoryFilter").value;

  tbody.innerHTML = "";

  const hasilFilter = daftarBarang.filter((b) => {
    const cocokNamaAtauKode =
      b.nama.toLowerCase().includes(kataKunci) ||
      b.kode.toLowerCase().includes(kataKunci);
    const cocokKategori =
      kategoriDipilih === "ALL" || b.kategori === kategoriDipilih;
    return cocokNamaAtauKode && cocokKategori;
  });

  if (hasilFilter.length === 0) {
    tbody.innerHTML = `<tr><td colspan="9" style="text-align:center; color:#6b7280;">Produk tidak ditemukan.</td></tr>`;
  } else {
    hasilFilter.forEach((b, index) => {
      const status = cekStatus(b);
      const pesanWA = encodeURIComponent(
        `Halo Supplier, laporan dari GloyStok: Produk ${b.nama} (${b.kode}) tersisa ${b.stok} ${b.satuan}, mohon restok segera.`,
      );
      const linkWA = `https://wa.me/${NOMOR_WA}?text=${pesanWA}`;

      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${index + 1}</td>
        <td><strong>${b.kode}</strong></td>
        <td>${b.nama}</td>
        <td>${b.kategori}</td>
        <td>
          <div class="stok-control">
            <button class="btn-qty" onclick="ubahStok('${b.kode}', -1)">-</button>
            <span class="qty-val">${b.stok}</span>
            <button class="btn-qty" onclick="ubahStok('${b.kode}', 1)">+</button>
          </div>
        </td>
        <td>${b.satuan}</td>
        <td>${b.min} ${b.satuan}</td>
        <td><span class="status-badge ${status.className}">${status.label}</span></td>
        <td>
          <div class="action-btns">
            <button class="btn-action-icon" onclick="bukaFormEdit('${b.kode}')" title="Edit Nama">✏️</button>
            <button class="btn-action-icon" onclick="hapusProduk('${b.kode}')" title="Hapus Produk" style="color: #ef4444;">🗑️</button>
            <a href="${linkWA}" target="_blank" class="btn-wa-restok">📲 Pesan</a>
          </div>
        </td>
      `;
      tbody.appendChild(row);
    });
  }

  updateBannerPeringatan();
}

document.addEventListener("DOMContentLoaded", renderTabel);
