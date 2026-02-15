import { useState } from 'react'
import FilterBar from './components/FilterBar'
import UserTable from './components/TreroristTable'
import dataTerrorist from './data.json'

const initFilters = { name: '', status: '', attacksCount: '' }

function App() {
  const [filters, setFilters] = useState(initFilters)

  let filteredTerrorist = dataTerrorist

  if (filters.name !== '') {
    filteredTerrorist = filteredTerrorist.filter(terrorist =>
      terrorist.name.toLowerCase().includes(filters.name.toLowerCase())
    )
  }

  if (filters.status !== '') {
    filteredTerrorist = filteredTerrorist.filter(terrorist =>
      terrorist.status == filters.status
    )
  }

  if (filters.attacksCount !== '') {
    filteredTerrorist = filteredTerrorist.filter(terrorist =>
      terrorist.attacksCount === Number(filters.attacksCount)
    )
  }

  const getMostDangerous = () => {
    const mostDangerous = dataTerrorist
      .filter(terrorist =>
        terrorist.status === 'active' && terrorist.imageUrl != null
      )
      .sort((a, b) => b.attacksCount - a.attacksCount)[0]

    if (mostDangerous) {
      setFilters({ name: mostDangerous.name, status: '', attacksCount: '' })
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-4 min-h-screen font-sans">
      <h1 className="text-3xl font-bold mb-8 text-center text-black">Threat Actor Database</h1>
      <button
        onClick={getMostDangerous}
        className="mb-4 px-4 py-2 bg-black text-white rounded hover:bg-gray-800"
      > Find Most Dangerous </ button>
      <FilterBar filters={filters} onFilterChange={setFilters} />
      <UserTable terrorists={filteredTerrorist} />
    </div>
  )
}

export default App