interface TodoFiltersProps {
    setFilter: (filter: "all" | "active" | "completed") => void;
}

export default function TodoFilters({ setFilter }: TodoFiltersProps) {
    return (
        <div>
            <button onClick={() => setFilter("all")}>All</button>
            <button onClick={() => setFilter("active")}>Active</button>
            <button onClick={() => setFilter("completed")}>Completed</button>
        </div>
    )
}