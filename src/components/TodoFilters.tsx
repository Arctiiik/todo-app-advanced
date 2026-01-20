/** Filter controls and todo counts display */

import type { FilterType } from '../types/todo.types';
import type { TodoFiltersProps } from '../types/todo.types';

export const TodoFilters: React.FC<TodoFiltersProps> = ({
    currentFilter,
    onFilterChange,
    totalCount,
    activeCount,
    completedCount,
    onClearCompleted,
}: TodoFiltersProps) => {
    const isActive = (filter: FilterType) => currentFilter === filter;

    return (
        <div className="todo-filters">
            <div className="todo-counts">
                <span> {activeCount === 1 ? 'item' : 'items'} left</span>
            </div>

            <div className="filter-buttons">
                <button
                    onClick={() => onFilterChange('all')}
                    className={isActive('all') ? 'active' : ''}
                >
                    All
                    <span className="count">{totalCount}</span>
                </button>

                <button
                    onClick={() => onFilterChange('active')}
                    className={isActive('active') ? 'active' : ''}
                >
                    Active
                    <span className="count">{activeCount}</span>
                </button>

                <button
                    onClick={() => onFilterChange('completed')}
                    className={isActive('completed') ? 'active' : ''}
                >
                    Completed
                    <span className="count">{completedCount}</span>
                </button>

                {completedCount > 0 && (
                    <button 
                    onClick={() => onClearCompleted()}
                    className="clear-completed"
                    >
                        Clear Completed
                    </button>
                )}
            </div>
        </div>
    );
}
