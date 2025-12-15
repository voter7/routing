import React from 'react';
import styles from './app.module.css';

function NotFoundPage() {
    return (
        <div className={styles.notFoundPage}>
            <h1>404 - Страница не найдена</h1>
            <p>Извините, запрошенная страница не существует.</p>
        </div>
    );
}

export default NotFoundPage;
