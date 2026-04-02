import Header from '../components/layout/Header'
import FilterBar from '../components/common/FilterBar'
import { PieBreakdown, PassRateBreakdown, SpecialPopTable } from '../components/demographics/DemographicPanel'
import { useApp } from '../context/AppContext'
import { allDemographics } from '../utils/demographics'
import { useMemo } from 'react'

export default function DemographicsPage() {
  const { filteredStudents } = useApp()
  const demo = useMemo(() => allDemographics(filteredStudents), [filteredStudents])

  return (
    <>
      <Header title="Demographics" subtitle="Score breakdowns by student subgroups" />
      <div className="p-6 space-y-6">
        <FilterBar />

        {/* Gender */}
        <section>
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Gender</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <PieBreakdown title="Distribution" data={demo.gender} />
            <PassRateBreakdown title="Gender" data={demo.gender} />
          </div>
        </section>

        {/* Ethnicity */}
        <section>
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Ethnicity / Race</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <PieBreakdown title="Distribution" data={demo.ethnicity} />
            <PassRateBreakdown title="Ethnicity" data={demo.ethnicity} />
          </div>
        </section>

        {/* Grade Level */}
        <section>
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Grade Level</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <PieBreakdown title="Distribution" data={demo.gradeLevel} />
            <PassRateBreakdown title="Grade" data={demo.gradeLevel} />
          </div>
        </section>

        {/* Special populations */}
        <section>
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Special Populations</h2>
          <SpecialPopTable data={demo.specialPopulations} />
        </section>
      </div>
    </>
  )
}
