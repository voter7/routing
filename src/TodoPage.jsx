import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import styles from './app.module.css';



function TodoPage() {
    const { id } = useParams();  //получение id задачи
    const navigate = useNavigate(); //переход на другую страницу
    const [todo, setTodo] = useState(null);  // массив задач
    const [loading, setLoading] = useState(true);  // статус загрузки данных
    const [newTitle, setNewTitle] = useState('');  // временное поле для редактируемого текста
    const [isEditing, setIsEditing] = useState(false);  // ID задачи, которая сейчас редактируется


    const API_URL = 'http://localhost:3005/todos';  // URL API сервера для работы с задачами


    // Загружаем задачу по id
    useEffect(() => {
        fetch(`${API_URL}/${id}`)
        .then(res => res.json())
        .then(data => {
            setTodo(data);
            setNewTitle(data.title);
            setLoading(false);
        });
    }, [id]);


    // Сохранение изменений
    const handleSave = () => {
        fetch(`${API_URL}/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title: newTitle }),
        })
        .then(res => res.json())
        .then(updated => {
            setTodo(updated);  // обновляем задачу в состоянии
            setIsEditing(false);  // выход из режима редактирования
            navigate('/'); // вернуться на главный список
        });
    };


    //Удаление задачи
    const handleDelete = (id) => {
        fetch(`${API_URL}/${id}`, {    // DELETE-запрос по ID
        method: 'DELETE'
    })
        .then(() => {
            navigate('/');
        });
    };

    //Начало редактиования
    const handleEditStart = () => {
        setIsEditing(true);   // запоминаем, какая задача редактируется
    };


    if (loading) return <p>Загрузка...</p>;
    if (!todo) return <p>Задача не найдена</p>;


    return (
        <div className={styles.todoPageContainer}>
            <h2>Задача</h2>

                {/* Кнопка "Назад" */}
            <button
                className={styles.backButton}
                onClick={() => navigate(-1)}
                aria-label="Назад"
            >
            ←
            </button>

            {isEditing ? (
                <div className={styles.todoEditArea}>
                    <textarea
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className={styles.todoEditTextarea}
                    rows={4}
                    />
                    <button className={`${styles.btnSave} ${styles.btnTodo}`} onClick={handleSave}>Сохранить</button>
                    <button className={styles.btnDelete} onClick={() => handleDelete(todo.id)}>Удалить</button>
                    {/* <button className={styles.btnEdit} onClick={handleEditStart}>Изменить</button> */}
                </div>

                ) : (
                <div className={styles.todoEditArea}>
                    <p className={styles.todoTitle}>{todo.title}</p>
                    <button className={styles.btnEdit} onClick={handleEditStart}>Изменить</button>
                    <button className={styles.btnDelete} onClick={() => handleDelete(todo.id)}>Удалить</button>
                </div>
            )}
        </div>
    );
}

export default TodoPage;
