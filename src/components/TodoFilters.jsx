const FILTER_OPTIONS = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'completed', label: 'Completed' },
]

export function TodoFilters({ filter, onChangeFilter }) {
  return (
    <div className="todo-filters" role="tablist" aria-label="Filter todo items">
      {FILTER_OPTIONS.map((option) => (
        <button
          key={option.key}
          type="button"
          className={filter === option.key ? 'is-active' : ''}
          onClick={() => onChangeFilter(option.key)}
          aria-pressed={filter === option.key}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
