// ============================================
// PAGE: PENELITIAN
// Data otomatis filter jenis = Penelitian
// ============================================

function PenelitianPage({ data, onViewDetail }) {
    const [search, setSearch] = useState('');
    const [filterSemester, setFilterSemester] = useState('');

    const penelitianData = useMemo(() => {
        return data.filter(d => d.jenis && d.jenis.toLowerCase().includes('penelitian'));
    }, [data]);

    const semesterOptions = useMemo(() => {
        const semesters = [...new Set(penelitianData.map(d => d.semester).filter(Boolean))];
        return semesters.sort();
    }, [penelitianData]);

    const filteredData = useMemo(() => {
        let result = penelitianData;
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
    }, [penelitianData, filterSemester, search]);

    return (
        <div className="page-penelitian">
            <PageHeader
                icon="fa-microscope"
                title="Data Penelitian"
                description={`Total ${penelitianData.length} kegiatan penelitian dosen`}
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
                title="Data Penelitian"
                icon="fa-microscope"
            />
        </div>
    );
}
