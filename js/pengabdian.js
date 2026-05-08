// ============================================
// PAGE: PENGABDIAN
// Data otomatis filter jenis = Pengabdian
// ============================================

function PengabdianPage({ data, onViewDetail }) {
    const [search, setSearch] = useState('');
    const [filterSemester, setFilterSemester] = useState('');

    const pengabdianData = useMemo(() => {
        return data.filter(d => d.jenis && d.jenis.toLowerCase().includes('pengabdian'));
    }, [data]);

    const semesterOptions = useMemo(() => {
        const semesters = [...new Set(pengabdianData.map(d => d.semester).filter(Boolean))];
        return semesters.sort();
    }, [pengabdianData]);

    const filteredData = useMemo(() => {
        let result = pengabdianData;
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
    }, [pengabdianData, filterSemester, search]);

    return (
        <div className="page-pengabdian">
            <PageHeader
                icon="fa-hands-helping"
                title="Data Pengabdian"
                description={`Total ${pengabdianData.length} kegiatan pengabdian masyarakat dosen`}
            />
            <SearchFilterBar
                search={search}
                onSearchChange={setSearch}
                filterJenis=""
                onFilterJenisChange={() => {}}
                filterSemester={filterSemester}
                onFilterSemesterChange={setFilterSemester}
                semesterOptions={semesterOptions}
                showJenisFilter={false}
            />
            <DataTable
                data={filteredData}
                onViewDetail={onViewDetail}
                title="Data Pengabdian"
                icon="fa-hands-helping"
            />
        </div>
    );
}
