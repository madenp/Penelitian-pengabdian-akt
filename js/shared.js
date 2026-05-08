// ============================================
// DATABASE PENELITIAN & PENGABDIAN
// Shared Utilities, Hooks & Components
// File ini di-load PERTAMA sebelum page files
// ============================================

const { useState, useEffect, useMemo, useCallback } = React;

// ── Utility ─────────────────────────────────────
function hideLoadingScreen() {
    const el = document.getElementById('loading-screen');
    if (el) el.classList.add('hidden');
}

function formatDate(val) {
    if (!val || val === '-') return '-';
    try {
        const d = new Date(val);
        if (isNaN(d.getTime())) return val;
        return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    } catch {
        return val;
    }
}

function parseSheetData(rawData) {
    if (!rawData || rawData.length < 2) return [];

    const keys = APP_CONFIG.COLUMNS.map(c => c.key);

    return rawData.slice(1).map((row, idx) => {
        const obj = {};
        keys.forEach((key, i) => {
            obj[key] = row[i] !== undefined && row[i] !== null ? String(row[i]).trim() : '';
        });
        if (!obj.no) obj.no = String(idx + 1);
        return obj;
    }).filter(row => {
        return Object.values(row).some(v => v !== '' && v !== '0');
    });
}

// ── Hash Router Helper ──────────────────────────
function useHashRouter() {
    const [hash, setHash] = useState(window.location.hash.replace('#', '') || 'beranda');

    useEffect(() => {
        const onHashChange = () => {
            setHash(window.location.hash.replace('#', '') || 'beranda');
        };
        window.addEventListener('hashchange', onHashChange);
        return () => window.removeEventListener('hashchange', onHashChange);
    }, []);

    const navigate = useCallback((page) => {
        window.location.hash = page;
    }, []);

    return [hash, navigate];
}

// ── Navigation Tabs Config ──────────────────────
const NAV_TABS = [
    { key: 'beranda', label: 'Beranda', icon: 'fa-home' },
    { key: 'dosen', label: 'Dosen', icon: 'fa-chalkboard-teacher' },
    { key: 'penelitian', label: 'Penelitian', icon: 'fa-microscope' },
    { key: 'pengabdian', label: 'Pengabdian', icon: 'fa-hands-helping' },
];

// ── Navbar ──────────────────────────────────────
function Navbar({ onRefresh, isLoading, activePage, onPageChange }) {
    return (
        <nav className="navbar">
            <div className="navbar-inner">
                <div className="navbar-brand">
                    <div className="navbar-icon">
                        <i className="fas fa-flask"></i>
                    </div>
                    <div>
                        <div className="navbar-title">{APP_CONFIG.APP_TITLE}</div>
                        <div className="navbar-subtitle">{APP_CONFIG.APP_SUBTITLE}</div>
                    </div>
                </div>
                <div className="navbar-actions">
                    <a
                        href="https://gemini.google.com/gem/1uNg7mn4fzBbOTIzES7b8DV9_k2bFZ2wU?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-refresh"
                        style={{ textDecoration: 'none', marginRight: '8px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                        title="Ekstrak Data SISTER dengan Gemini Gem"
                    >
                        <i className="fas fa-sparkles"></i>
                        Ekstrak SISTER
                    </a>
                    <a
                        href="https://docs.google.com/spreadsheets/d/1MjHrWewVIdXnfzo9hEB2ewDpVaoZM6dNooZSPfScZOo/edit?gid=0#gid=0"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-refresh"
                        style={{ textDecoration: 'none', marginRight: '8px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                    >
                        <i className="fas fa-file-excel"></i>
                        Sheet
                    </a>
                    <button
                        className={`btn-refresh ${isLoading ? 'loading' : ''}`}
                        onClick={onRefresh}
                        disabled={isLoading}
                    >
                        <i className="fas fa-sync-alt"></i>
                        {isLoading ? 'Memuat...' : 'Refresh'}
                    </button>
                </div>
            </div>
            <div className="nav-tabs">
                {NAV_TABS.map(tab => (
                    <button
                        key={tab.key}
                        className={`nav-tab ${activePage === tab.key ? 'active' : ''}`}
                        onClick={() => onPageChange(tab.key)}
                    >
                        <i className={`fas ${tab.icon}`}></i>
                        <span>{tab.label}</span>
                    </button>
                ))}
            </div>
        </nav>
    );
}

// ── Stats Cards ─────────────────────────────────
function StatsCards({ data }) {
    const stats = useMemo(() => {
        const total = data.length;
        const penelitian = data.filter(d => d.jenis && d.jenis.toLowerCase().includes('penelitian')).length;
        const pengabdian = data.filter(d => d.jenis && d.jenis.toLowerCase().includes('pengabdian')).length;
        const uniqueDosen = new Set(data.map(d => d.nama).filter(Boolean)).size;
        return { total, penelitian, pengabdian, uniqueDosen };
    }, [data]);

    return (
        <div className="stats-grid">
            <div className="stat-card animate-in animate-in-delay-1">
                <div className="stat-icon total">
                    <i className="fas fa-database"></i>
                </div>
                <div className="stat-info">
                    <div className="stat-value">{stats.total}</div>
                    <div className="stat-label">Total Data</div>
                </div>
            </div>
            <div className="stat-card animate-in animate-in-delay-2">
                <div className="stat-icon penelitian">
                    <i className="fas fa-microscope"></i>
                </div>
                <div className="stat-info">
                    <div className="stat-value">{stats.penelitian}</div>
                    <div className="stat-label">Penelitian</div>
                </div>
            </div>
            <div className="stat-card animate-in animate-in-delay-3">
                <div className="stat-icon pengabdian">
                    <i className="fas fa-hands-helping"></i>
                </div>
                <div className="stat-info">
                    <div className="stat-value">{stats.pengabdian}</div>
                    <div className="stat-label">Pengabdian</div>
                </div>
            </div>
            <div className="stat-card animate-in animate-in-delay-4">
                <div className="stat-icon dosen">
                    <i className="fas fa-chalkboard-teacher"></i>
                </div>
                <div className="stat-info">
                    <div className="stat-value">{stats.uniqueDosen}</div>
                    <div className="stat-label">Dosen</div>
                </div>
            </div>
        </div>
    );
}

// ── Search & Filter Bar ─────────────────────────
function SearchFilterBar({ search, onSearchChange, filterJenis, onFilterJenisChange, filterSemester, onFilterSemesterChange, semesterOptions, showJenisFilter }) {
    return (
        <div className="search-filter-bar animate-in">
            <div className="search-wrapper">
                <i className="fas fa-search"></i>
                <input
                    type="text"
                    className="search-input"
                    placeholder="Cari nama dosen, judul kegiatan, NIDN..."
                    value={search}
                    onChange={e => onSearchChange(e.target.value)}
                />
            </div>
            {showJenisFilter !== false && (
                <select
                    className="filter-select"
                    value={filterJenis}
                    onChange={e => onFilterJenisChange(e.target.value)}
                >
                    <option value="">Semua Jenis</option>
                    <option value="penelitian">Penelitian</option>
                    <option value="pengabdian">Pengabdian</option>
                </select>
            )}
            <select
                className="filter-select"
                value={filterSemester}
                onChange={e => onFilterSemesterChange(e.target.value)}
            >
                <option value="">Semua Semester</option>
                {semesterOptions.map(s => (
                    <option key={s} value={s}>{s}</option>
                ))}
            </select>
        </div>
    );
}

// ── Data Table ──────────────────────────────────
function DataTable({ data, onViewDetail, title, icon }) {
    const [sortKey, setSortKey] = useState(null);
    const [sortDir, setSortDir] = useState('asc');
    const [page, setPage] = useState(1);
    const perPage = APP_CONFIG.ROWS_PER_PAGE;

    useEffect(() => { setPage(1); }, [data]);

    const handleSort = (key) => {
        if (sortKey === key) {
            setSortDir(prev => prev === 'asc' ? 'desc' : 'asc');
        } else {
            setSortKey(key);
            setSortDir('asc');
        }
    };

    const sortedData = useMemo(() => {
        if (!sortKey) return data;
        return [...data].sort((a, b) => {
            const valA = (a[sortKey] || '').toLowerCase();
            const valB = (b[sortKey] || '').toLowerCase();
            if (valA < valB) return sortDir === 'asc' ? -1 : 1;
            if (valA > valB) return sortDir === 'asc' ? 1 : -1;
            return 0;
        });
    }, [data, sortKey, sortDir]);

    const totalPages = Math.max(1, Math.ceil(sortedData.length / perPage));
    const pagedData = sortedData.slice((page - 1) * perPage, page * perPage);

    const tableColumns = APP_CONFIG.COLUMNS.filter(c => APP_CONFIG.TABLE_COLUMNS.includes(c.key));

    const renderPageButtons = () => {
        const buttons = [];
        const maxVisible = 5;
        let start = Math.max(1, page - Math.floor(maxVisible / 2));
        let end = Math.min(totalPages, start + maxVisible - 1);
        if (end - start + 1 < maxVisible) {
            start = Math.max(1, end - maxVisible + 1);
        }

        buttons.push(
            <button key="prev" className="btn-page" disabled={page <= 1} onClick={() => setPage(page - 1)}>
                <i className="fas fa-chevron-left"></i>
            </button>
        );

        for (let i = start; i <= end; i++) {
            buttons.push(
                <button key={i} className={`btn-page ${page === i ? 'active' : ''}`} onClick={() => setPage(i)}>
                    {i}
                </button>
            );
        }

        buttons.push(
            <button key="next" className="btn-page" disabled={page >= totalPages} onClick={() => setPage(page + 1)}>
                <i className="fas fa-chevron-right"></i>
            </button>
        );

        return buttons;
    };

    const renderJenisBadge = (jenis) => {
        if (!jenis) return '-';
        const lower = jenis.toLowerCase();
        if (lower.includes('penelitian')) {
            return <span className="badge badge-penelitian"><i className="fas fa-microscope"></i> Penelitian</span>;
        }
        if (lower.includes('pengabdian')) {
            return <span className="badge badge-pengabdian"><i className="fas fa-hands-helping"></i> Pengabdian</span>;
        }
        return jenis;
    };

    const renderCell = (row, key) => {
        if (key === 'jenis') return renderJenisBadge(row[key]);
        if (key === 'kegiatan') return <span className="td-title" title={row[key]}>{row[key] || '-'}</span>;
        if (key === 'nama') return <span className="td-nama">{row[key] || '-'}</span>;
        if (key === 'tanggal_terbit') return formatDate(row[key]);
        return row[key] || '-';
    };

    return (
        <div className="table-card animate-in">
            <div className="table-header">
                <div className="table-title">
                    <i className={`fas ${icon || 'fa-table'}`}></i>
                    {title || 'Data Penelitian & Pengabdian'}
                    <span className="table-count">({data.length} data)</span>
                </div>
            </div>

            {data.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-icon"><i className="fas fa-inbox"></i></div>
                    <div className="empty-title">Tidak ada data ditemukan</div>
                    <div className="empty-desc">Coba ubah filter atau kata kunci pencarian Anda</div>
                </div>
            ) : (
                <>
                    <div className="table-wrapper">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    {tableColumns.map(col => (
                                        <th
                                            key={col.key}
                                            onClick={() => handleSort(col.key)}
                                            className={`col-${col.key} ${sortKey === col.key ? 'sorted' : ''}`}
                                        >
                                            {col.label}
                                            <span className="sort-icon">
                                                <i className={`fas ${sortKey === col.key ? (sortDir === 'asc' ? 'fa-sort-up' : 'fa-sort-down') : 'fa-sort'}`}></i>
                                            </span>
                                        </th>
                                    ))}
                                    <th className="col-aksi">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pagedData.map((row, idx) => (
                                    <tr key={idx}>
                                        {tableColumns.map(col => (
                                            <td key={col.key} className={`col-${col.key}`}>{renderCell(row, col.key)}</td>
                                        ))}
                                        <td className="col-aksi">
                                            <button className="btn-detail" onClick={() => onViewDetail(row)}>
                                                <i className="fas fa-eye"></i> Detail
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="pagination">
                        <div className="pagination-info">
                            Menampilkan {(page - 1) * perPage + 1}–{Math.min(page * perPage, sortedData.length)} dari {sortedData.length} data
                        </div>
                        <div className="pagination-buttons">
                            {renderPageButtons()}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}

// ── Detail Modal ────────────────────────────────
function DetailModal({ item, onClose }) {
    if (!item) return null;

    useEffect(() => {
        const handler = (e) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [onClose]);

    const renderDetailValue = (col) => {
        const val = item[col.key];
        if (col.key === 'jenis' && val) {
            const cls = val.toLowerCase().includes('penelitian') ? 'badge-penelitian' : 'badge-pengabdian';
            return <span className={`badge ${cls}`}>{val}</span>;
        }
        if (col.key === 'tanggal_terbit') return formatDate(val);
        return val || '-';
    };

    return (
        <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
            <div className="modal-content">
                <div className="modal-header">
                    <span className="modal-title">
                        <i className="fas fa-info-circle" style={{ color: 'var(--accent-primary-light)', marginRight: 8 }}></i>
                        Detail Data
                    </span>
                    <button className="btn-close-modal" onClick={onClose}>
                        <i className="fas fa-times"></i>
                    </button>
                </div>
                <div className="modal-body">
                    <div className="detail-grid">
                        {APP_CONFIG.COLUMNS.map(col => (
                            <div className="detail-item" key={col.key}>
                                <div className="detail-label">
                                    <i className={`fas ${col.icon}`} style={{ marginRight: 6 }}></i>
                                    {col.label}
                                </div>
                                <div className="detail-value">
                                    {renderDetailValue(col)}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

// ── Page Header ─────────────────────────────────
function PageHeader({ icon, title, description }) {
    return (
        <div className="page-header animate-in">
            <div className="page-header-icon">
                <i className={`fas ${icon}`}></i>
            </div>
            <div>
                <h1 className="page-header-title">{title}</h1>
                <p className="page-header-desc">{description}</p>
            </div>
        </div>
    );
}
