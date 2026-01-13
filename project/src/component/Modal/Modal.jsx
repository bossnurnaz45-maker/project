import './Modal.css';

const Modal = ({ appeal, onClose }) => {
  if (!appeal) return null;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU');
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h2>Обращение #{appeal.id}</h2>
        
        <div className="modal-field">
          <strong>Категория:</strong> {appeal.category}
        </div>
        
        <div className="modal-field">
          <strong>Адрес:</strong> {appeal.address}
        </div>
        
        <div className="modal-field">
          <strong>Статус:</strong> 
          <span className={`status status-${appeal.status.replace(' ', '-').toLowerCase()}`}>
            {appeal.status}
          </span>
        </div>
        
        <div className="modal-field">
          <strong>Дата регистрации:</strong> {formatDate(appeal.created_at)}
        </div>
        
        <div className="modal-field">
          <strong>Описание:</strong>
          <p>{appeal.description}</p>
        </div>
        
        {appeal.photo && (
          <div className="modal-field">
            <strong>Фото:</strong>
            <img 
              src={appeal.photo} 
              alt={`Обращение ${appeal.id}`} 
              className="modal-photo"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </div>
        )}
        
        <div className="modal-field">
          <strong>Координаты:</strong>
          <p>Широта: {appeal.latitude}, Долгота: {appeal.longitude}</p>
        </div>
      </div>
    </div>
  );
};

export default Modal;
