// ============================================
// PAGE: DOSEN
// Daftar dosen unik + expandable kegiatan
// ============================================

function DosenPage({ data, onViewDetail }) {
    const [searchDosen, setSearchDosen] = useState('');
    const [expandedDosen, setExpandedDosen] = useState(null);

    const dosenList = useMemo(() => {
        const dosenMap = {};
        data.forEach(d => {
            if (!d.nama) return;
            if (!dosenMap[d.nama]) {
                dosenMap[d.nama] = {
                    nama: d.nama,
                    nidn: d.nidn || '-',
                    penelitian: 0,
                    pengabdian: 0,
                    kegiatan: [],
                };
            }
            const jenis = (d.jenis || '').toLowerCase();
            if (jenis.includes('penelitian')) dosenMap[d.nama].penelitian++;
            if (jenis.includes('pengabdian')) dosenMap[d.nama].pengabdian++;
            dosenMap[d.nama].kegiatan.push(d);
        });
        return Object.values(dosenMap).sort((a, b) => a.nama.localeCompare(b.nama));
    }, [data]);

    const filteredDosen = useMemo(() => {
        if (!searchDosen.trim()) return dosenList;
        const q = searchDosen.toLowerCase().trim();
        return dosenList.filter(d =>
            d.nama.toLowerCase().includes(q) || d.nidn.toLowerCase().includes(q)
        );
    }, [dosenList, searchDosen]);

    const toggleExpand = (nama) => {
        setExpandedDosen(prev => prev === nama ? null : nama);
    };

    return (
        <div className="page-dosen">
            <PageHeader
                icon="fa-chalkboard-teacher"
                title="Data Dosen"
                description={`Menampilkan ${dosenList.length} dosen dengan kegiatan penelitian dan pengabdian`}
            />

            <div className="search-filter-bar animate-in">
                <div className="search-wrapper" style={{ flex: 1 }}>
                    <i className="fas fa-search"></i>
                    <input
                        type="text"
                        className="search-input"
                        placeholder="Cari nama dosen atau NIDN..."
                        value={searchDosen}
                        onChange={e => setSearchDosen(e.target.value)}
                    />
                </div>
            </div>

            {filteredDosen.length === 0 ? (
                <div className="table-card animate-in">
                    <div className="empty-state">
                        <div className="empty-icon"><i className="fas fa-user-slash"></i></div>
                        <div className="empty-title">Dosen tidak ditemukan</div>
                        <div className="empty-desc">Coba ubah kata kunci pencarian Anda</div>
                    </div>
                </div>
            ) : (
                <div className="dosen-grid">
                    {filteredDosen.map((dosen, idx) => (
                        <div
                            key={dosen.nama}
                            className={`dosen-card animate-in ${expandedDosen === dosen.nama ? 'expanded' : ''}`}
                            style={{ animationDelay: `${Math.min(idx * 0.04, 0.4)}s` }}
                        >
                            <div className="dosen-card-header" onClick={() => toggleExpand(dosen.nama)}>
                                <div className="dosen-avatar">
                                    <i className="fas fa-user-tie"></i>
                                </div>
                                <div className="dosen-info">
                                    <div className="dosen-nama">{dosen.nama}</div>
                                    <div className="dosen-nidn">
                                        <i className="fas fa-id-card"></i> NIDN: {dosen.nidn}
                                    </div>
                                </div>
                                <div className="dosen-expand-icon">
                                    <i className={`fas fa-chevron-${expandedDosen === dosen.nama ? 'up' : 'down'}`}></i>
                                </div>
                            </div>

                            <div className="dosen-stats">
                                <div className="dosen-stat">
                                    <div className="dosen-stat-icon penelitian">
                                        <i className="fas fa-microscope"></i>
                                    </div>
                                    <div className="dosen-stat-info">
                                        <span className="dosen-stat-value">{dosen.penelitian}</span>
                                        <span className="dosen-stat-label">Penelitian</span>
                                    </div>
                                </div>
                                <div className="dosen-stat">
                                    <div className="dosen-stat-icon pengabdian">
                                        <i className="fas fa-hands-helping"></i>
                                    </div>
                                    <div className="dosen-stat-info">
                                        <span className="dosen-stat-value">{dosen.pengabdian}</span>
                                        <span className="dosen-stat-label">Pengabdian</span>
                                    </div>
                                </div>
                                <div className="dosen-stat total-stat">
                                    <div className="dosen-stat-icon total">
                                        <i className="fas fa-layer-group"></i>
                                    </div>
                                    <div className="dosen-stat-info">
                                        <span className="dosen-stat-value">{dosen.kegiatan.length}</span>
                                        <span className="dosen-stat-label">Total</span>
                                    </div>
                                </div>
                            </div>

                            {expandedDosen === dosen.nama && (
                                <div className="dosen-kegiatan-list">
                                    <div className="dosen-kegiatan-title">
                                        <i className="fas fa-list-ul"></i> Daftar Kegiatan
                                    </div>
                                    {dosen.kegiatan.map((kegiatan, kIdx) => (
                                        <div className="dosen-kegiatan-item" key={kIdx}>
                                            <div className="dosen-kegiatan-row">
                                                <span className="dosen-kegiatan-no">{kIdx + 1}</span>
                                                <div className="dosen-kegiatan-content">
                                                    <div className="dosen-kegiatan-nama" title={kegiatan.kegiatan}>
                                                        {kegiatan.kegiatan || '-'}
                                                    </div>
                                                    <div className="dosen-kegiatan-meta">
                                                        {kegiatan.jenis && (
                                                            <span className={`badge badge-sm ${kegiatan.jenis.toLowerCase().includes('penelitian') ? 'badge-penelitian' : 'badge-pengabdian'}`}>
                                                                {kegiatan.jenis}
                                                            </span>
                                                        )}
                                                        {kegiatan.semester && (
                                                            <span className="meta-semester">
                                                                <i className="fas fa-graduation-cap"></i> {kegiatan.semester}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                                <button className="btn-detail btn-detail-sm" onClick={(e) => { e.stopPropagation(); onViewDetail(kegiatan); }}>
                                                    <i className="fas fa-eye"></i>
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
