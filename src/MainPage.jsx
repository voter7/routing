import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import styles from './app.module.css';

// Главная страница с списком дел
function MainPage() {
    const [todos, setTodos] = useState([]);  // массив задач
    const [loading, setLoading] = useState(true);  // статус загрузки данных
    const [newTitle, setNewTitle] = useState('');    // временное поле для редактируемого текста
    const [searchTerm, setSearchTerm] = useState('');   // строка поиска
    const [sortByAlpha, setSortByAlpha] = useState(false);  // флаг включения сортировки по алфавиту
    const [isEditing, setIsEditing] = useState(null);  // ID задачи, которая сейчас редактируется
    const navigate = useNavigate();


    const API_URL = 'http://localhost:3005/todos';  // URL API сервера для работы с задачами

        useEffect(() => {
            fetchTodos();     // вызов функции загрузки задач при первом рендере компонента
        }, []);

    //Загрузка задач
    const fetchTodos = () => {
        console.log('Запрос к API...');
        setLoading(true);  // статус загрузки
        fetch(API_URL)   // GET-запрос к API
            .then(res => res.json())   // JSON-ответ
            .then(data => {
                console.log('Ответ API:', data);
                // Проверка, что data — массив задач
                if (Array.isArray(data)) {
                    setTodos(data);  // устанавливаем список задач
                } else {
                    setTodos([]); // оставляем существующий формат
                }
                setLoading(false);  // отключаем статус загрузки
            })
            .catch(error => {
                console.error('Ошибка при загрузке:', error);   // обработка ошибок
                setLoading(false);
            });
    };

    // Добавление новой задачи
    const handleAdd = () => {
        const newTodo = {
            title: 'Новая задача',
            completed: false,
        };

        fetch(API_URL, {
            method: 'POST',   // метод POST для добавления
            headers: { 'Content-Type': 'application/json' },  // заголовки
            body: JSON.stringify(newTodo),   // тело — новая задача
        })
        .then(res => res.json())  // JSON-ответ
        .then(addedTodo => {
            setTodos(prev => [ ...prev, addedTodo ]);  // добавление новой задачи к списку
        });
  };


    //Обработчик изменений заголовка
    const handleChangeTitle = (e) => setNewTitle(e.target.value);  // обновление поля редактирования
    //Обработчик поиска
    const handleSearchChange = (e) => setSearchTerm(e.target.value); // обновление строки поиска


    // Фильтрация дел по поисковому запросу
    const filteredTodos = Array.isArray(todos) ? todos.filter(todo =>
        todo.title.toLowerCase().includes(searchTerm.toLowerCase())
    ) : [];

    // Сортировка по алфавиту
    const sortedTodos = sortByAlpha ? [...filteredTodos].sort((a, b) => a.title.localeCompare(b.title)) : filteredTodos;


    return (
        <div className={styles.todoContainer}>
            <h1>Список дел</h1>

            {/* Поиск */}
            <input
                type="text"
                placeholder="Поиск..."
                value={searchTerm}
                onChange={handleSearchChange}
                className={styles.searchInput}
            />

            {/* Сортировка */}
            <button className={styles.btn} onClick={() => setSortByAlpha(prev => !prev)}>
                {sortByAlpha ? 'Отменить сортировку' : 'Сортировать по алфавиту'}
            </button>

            {loading ? (<p>Загрузка...</p>) : sortedTodos.length > 0 ? (
                <ul className={styles.todoList} id="todoList">
                    {sortedTodos.map(({ id, title, completed }) => (
                        <li key={id} className={styles.todoListItem}>
                            {isEditing === id ? ( <>
                                <input
                                    className={styles.inputTask}
                                    type="text"
                                    value={newTitle}
                                    onChange={handleChangeTitle}
                                />
                            </>
                            ) : ( <>
                                {/* Переход на страницу конкретной задачи */}
                                <Link
                                    to={`/task/${id}`}
                                    style={{ cursor: 'pointer', textDecoration: 'underline' }}
                                    className={styles.taskTitle}
                                > {title}
                                </Link>
                                {/* /* {' '} - {completed ? 'Выполнено' : 'Не выполнено'} */ }
                            </>
                            )}
                        </li>
                    ))}
                </ul>
            ) : (
            <p className={styles.emptyMessage}>Нет задач. Нажмите "Добавить", чтобы начать.</p>
            )}
            <button className={styles.btn} onClick={handleAdd}>Добавить</button>
        </div>
    );
}

export default MainPage;
