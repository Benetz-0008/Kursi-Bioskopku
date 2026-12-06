# Simulasi Kursi Bioskop 3D (KapanRilis)

## Cara pasang di GitHub Pages
1. Buat repository baru di GitHub (Public), misalnya `bioskop`.
2. Klik **Add file > Upload files**, lalu seret SEMUA isi folder ini (index.html, folder assets, data, studio). Klik **Commit changes**.
3. Buka **Settings > Pages**. Di "Build and deployment", pilih **Deploy from a branch**, branch **main**, folder **/ (root)**, lalu **Save**.
4. Tunggu 1-2 menit. Alamatnya: `https://USERNAME.github.io/bioskop/`

## Isi folder
- `index.html` : halaman pilih bioskop (XXI / CGV / Cinépolis)
- `studio/*.html` : satu halaman per auditorium
- `data/<id>.js` : data satu auditorium (denah, ukuran layar, tribun, warna)
- `data/manifest.js` : daftar bioskop dan studio
- `assets/engine.js` : mesin 3D bersama (tidak perlu diubah untuk tambah auditorium)

## Tambah auditorium baru (3 file saja)
1. `data/<id>.js` : salin dari studio yang mirip, ubah isinya.
2. `data/manifest.js` : tambah satu baris studio.
3. `studio/<nama>.html` : salin dari halaman lain, ganti `data-studio`, judul, dan nama file data.
