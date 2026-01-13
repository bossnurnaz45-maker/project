import './Table.css'

const Table = ({ appeals, onRowClick, selectedId }) => {
    const formatDate = (dateString) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('ru-RU')
    };
    
    return (
        <div className="table-container">
            <table className="appeals-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Категория</th>
                        <th>Адрес</th>
                        <th>Статус</th>
                        <th>Дата регистрации</th>
                    </tr>
                </thead>
                <tbody>
                    {appeals.map((appeal) => (
                        <tr 
                            key={appeal.id}
                            onClick={() => onRowClick(appeal)}
                            className={selectedId === appeal.id ? 'selected' : ''}
                        >
                            <td>{appeal.id}</td>
                            <td>{appeal.category}</td>
                            <td>{appeal.address}</td>
                            <td>
                                <span className={`status status-${appeal.status.replace(' ', '-').toLowerCase()}`}>
                                    {appeal.status}
                                </span>
                            </td>
                            <td>{formatDate(appeal.created_at)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
export default Table
