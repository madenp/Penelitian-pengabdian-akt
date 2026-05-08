// ============================================
// KONFIGURASI — Database Penelitian & Pengabdian
// ============================================

const APP_CONFIG = {
    // Google Apps Script Web App URL
    APPS_SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbyAs86igp1OCGNol5FbHkjahE5e2yZjFanLgv9BE2BkZGdzpIhh5vmTTTMA5SdlLpzgbw/exec',

    // Judul aplikasi
    APP_TITLE: 'Database Penelitian & Pengabdian',
    APP_SUBTITLE: 'Dosen Akuntansi',

    // Jumlah baris per halaman tabel
    ROWS_PER_PAGE: 10,

    // Definisi kolom — sesuai header Google Sheet
    COLUMNS: [
        { key: 'no', label: 'No', icon: 'fa-hashtag' },
        { key: 'nidn', label: 'NIDN', icon: 'fa-id-card' },
        { key: 'nama', label: 'Nama', icon: 'fa-user' },
        { key: 'kegiatan', label: 'Kegiatan', icon: 'fa-file-alt' },
        { key: 'tanggal_terbit', label: 'Tanggal Terbit / Tgl SK', icon: 'fa-calendar-alt' },
        { key: 'bukti_dokumen', label: 'Bukti Dokumen', icon: 'fa-file-pdf' },
        { key: 'jenis', label: 'Jenis', icon: 'fa-tag' },
        { key: 'semester', label: 'Semester', icon: 'fa-graduation-cap' },
    ],

    // Kolom yang ditampilkan di tabel utama
    TABLE_COLUMNS: ['no', 'nama', 'kegiatan', 'jenis', 'semester'],

    // Kolom yang bisa dicari
    SEARCHABLE_COLUMNS: ['nama', 'nidn', 'kegiatan', 'bukti_dokumen'],
};
