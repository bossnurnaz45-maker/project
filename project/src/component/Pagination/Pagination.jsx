import './Pagination.css'

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
    return (
        <div className="pagination">
            <button onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}> Предыдущая
            </button>

            <span className='page-info'>
                Страница {currentPage} из {totalPages}
            </span>

            <button onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}> Следующая</button>
        </div>
    );
};

export default Pagination