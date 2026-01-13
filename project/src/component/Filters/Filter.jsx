import './Filter.css'

const Filter = ({statusFilter,setStatusFilter,searchQuery,setSearchQuery})=>{
    return(
        <div className="filters">
            <div className="filter-group">
                <label>Фильтр по статусу</label>
                <select 
                value={statusFilter} 
                onChange={(e)=>setStatusFilter(e.target.value)}>
                    <option value="Все">Все</option>
                    <option value="В работе">В работе</option>
                    <option value="Решено">Решено</option>
                    <option value="Отклонено">Отклонено</option>
                </select>
            </div>

            <div className="filter-group">
                <label>Поиск по категории:</label>
                <input
                 type="text"
                 placeholder='Введите категорию...' 
                 value={searchQuery}
                 onChange={(e)=>setSearchQuery(e.target.value)}/>
            </div>
        </div>
    )
}
export default Filter
