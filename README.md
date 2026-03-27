# Sistem Penjaminan Mutu Internal (SPMI) - Politeknik Negeri Malang

Aplikasi web untuk mendukung proses SPMI di Politeknik Negeri Malang dengan siklus PPEPP (Penetapan, Pelaksanaan, Evaluasi, Pengendalian, Peningkatan).

## Fitur Utama

- **Siklus PPEPP Lengkap**:
  - **Penetapan**: Manajemen Standar Mutu.
  - **Pelaksanaan**: Monitoring implementasi standar & bukti dukung.
  - **Evaluasi**: Penilaian Monev (Skala 0-4).
  - **Pengendalian**: Audit Mutu Internal (AMI) & Temuan (KTS/OB).
  - **Peningkatan**: Rencana Tindak Lanjut (RTM).

- **Manajemen User & Role**:
  - **Role**: Admin, P2MPP, Auditor, Auditi, Senat, Pimpinan.
  - **Admin Dashboard**: Manajemen Akun (Tambah, Edit, Hapus User).
  - **Keamanan**: Login terproteksi, Password visibility toggle, "Ingat Saya" (Persistensi Sesi).

- **Teknologi**:
  - Frontend: React + Vite + Tailwind CSS
  - Backend: Firebase Authentication + Firestore Database
  - Deployment: Firebase Hosting + GitHub Actions

## Cara Menjalankan (Lokal)

1.  Clone repositori ini.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Jalankan development server:
    ```bash
    npm run dev
    ```

## Konfigurasi Firebase & Deployment

Aplikasi ini sudah dikonfigurasi untuk terhubung ke Firebase Project `spmi-93660`.

### Setup Deployment Otomatis ke Firebase Hosting

1.  **Push ke GitHub**:
    Pastikan kode ini ada di repository GitHub Anda (branch `main`).

2.  **Dapatkan Service Account Key**:
    - Buka [Firebase Console](https://console.firebase.google.com/) -> Project Settings -> Service accounts.
    - Generate new private key -> Download JSON.

3.  **Set GitHub Secrets**:
    - Di GitHub Repo -> Settings -> Secrets -> Actions -> New Secret.
    - Name: `FIREBASE_SERVICE_ACCOUNT_SPMI_93660`
    - Value: (Paste isi JSON tadi).

4.  **Deploy**:
    Setiap kali Anda push ke `main`, GitHub Actions akan otomatis mendeploy aplikasi.
    URL: `https://spmi-93660.web.app` (atau sesuai konfigurasi project Anda).

## Akun Admin (Setup Awal)

Karena database baru, Anda perlu membuat akun admin pertama secara manual:
1.  Register akun baru di aplikasi.
2.  Buka Firebase Console -> Firestore Database -> collection `users`.
3.  Edit dokumen user tersebut, ubah field `role` menjadi `admin`.
