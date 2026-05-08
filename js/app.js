// ============================================
// DATABASE PENELITIAN & PENGABDIAN
// App Root — Router & Mount
// ============================================

function App() {
    const [data, setData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState('');
    const [filterJenis, setFilterJenis] = useState('');
    const [filterSemester, setFilterSemester] = useState('');
    const [selectedItem, setSelectedItem] = useState(null);
    const [activePage, navigate] = useHashRouter();

    const fetchData = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await fetch(APP_CONFIG.APPS_SCRIPT_URL);
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const json = await response.json();

            if (json.status === 'success' && Array.isArray(json.data)) {
                const parsed = parseSheetData(json.data);
                setData(parsed);
            } else if (Array.isArray(json)) {
                const parsed = parseSheetData(json);
                setData(parsed);
            } else {
                throw new Error(json.message || 'Format data tidak valid');
            }
        } catch (err) {
            console.error('Fetch error:', err);
            setError(err.message);
        } finally {
            setIsLoading(false);
            hideLoadingScreen();
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    // Filter & search for Beranda
    const filteredData = useMemo(() => {
        let result = data;

        if (filterJenis) {
            result = result.filter(d => d.jenis && d.jenis.toLowerCase().includes(filterJenis));
        }

        if (filterSemester) {
            result = result.filter(d => d.semester === filterSemester);
        }

        if (search.trim()) {
            const q = search.toLowerCase().trim();
            result = result.filter(d =>
                APP_CONFIG.SEARCHABLE_COLUMNS.some(key =>
                    d[key] && d[key].toLowerCase().includes(q)
                )
            );
        }

        return result;
    }, [data, filterJenis, filterSemester, search]);

    // Semester options
    const semesterOptions = useMemo(() => {
        const semesters = [...new Set(data.map(d => d.semester).filter(Boolean))];
        return semesters.sort();
    }, [data]);

    const renderPage = () => {
        if (error) {
            return (
                <div className="error-state">
                    <div className="error-icon"><i className="fas fa-exclamation-triangle"></i></div>
                    <div className="error-title">Gagal Memuat Data</div>
                    <div className="error-desc">{error}</div>
                    <button className="btn-retry" onClick={fetchData}>
                        <i className="fas fa-redo"></i> Coba Lagi
                    </button>
                </div>
            );
        }

        switch (activePage) {
            case 'dosen':
                return <DosenPage data={data} onViewDetail={setSelectedItem} />;
            case 'penelitian':
                return <PenelitianPage data={data} onViewDetail={setSelectedItem} />;
            case 'pengabdian':
                return <PengabdianPage data={data} onViewDetail={setSelectedItem} />;
            default:
                return (
                    <>
                        <StatsCards data={filteredData} />
                        <SearchFilterBar
                            search={search}
                            onSearchChange={setSearch}
                            filterJenis={filterJenis}
                            onFilterJenisChange={setFilterJenis}
                            filterSemester={filterSemester}
                            onFilterSemesterChange={setFilterSemester}
                            semesterOptions={semesterOptions}
                        />
                        <DataTable
                            data={filteredData}
                            onViewDetail={setSelectedItem}
                            title="Data Penelitian & Pengabdian"
                            icon="fa-table"
                        />
                    </>
                );
        }
    };

    return (
        <>
            <Navbar
                onRefresh={fetchData}
                isLoading={isLoading}
                activePage={activePage}
                onPageChange={navigate}
            />
            <main className="main-content">
                {renderPage()}
            </main>
            <footer className="app-footer">
                © 2026 Database Penelitian & Pengabdian — Dosen Akuntansi
            </footer>

            {selectedItem && (
                <DetailModal item={selectedItem} onClose={() => setSelectedItem(null)} />
            )}
        </>
    );
}

// ── Mount ───────────────────────────────────────
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
