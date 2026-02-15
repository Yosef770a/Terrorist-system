function FilterBar({ filters, onFilterChange }) {
  function handleChange(field, value) {
    onFilterChange({ ...filters, [field]: value });
  }

  return (
    <div className="flex flex-wrap gap-4 mb-8 p-4 rounded-lg bg-white/5 border border-white/15">
      <label className="flex flex-col gap-1 text-sm">
        name
        <input
          type="text"
          value={filters.name}
          onChange={(e) => handleChange('name', e.target.value)}
          placeholder="Filter by name"
          className="px-3 py-2 rounded-md border border-black/30 min-w-[140px] text-base bg-transparent"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        attacksCount
        <input
          type="number"
          value={filters.attacksCount}
          onChange={(e) => handleChange('attacksCount', e.target.value)}
          placeholder="Filtering by attacks"
          className="px-3 py-2 rounded-md border border-black/30 min-w-[140px] text-base bg-transparent"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        status
        <select
          value={filters.status}
          onChange={(e) => handleChange('status', e.target.value)}
          className="px-3 py-2 rounded-md border border-black/30 min-w-[140px] text-base bg-transparent"
        >
          <option value="">All</option>
          <option value="active">Active</option>
          <option value="quiet">Quiet</option>
          <option value="dead">Dead</option>
          <option value="agent">Israeli Agent</option>
        </select>
      </label>

    </div>
  );
}

export default FilterBar;

