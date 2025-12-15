import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainPage from './MainPage';
import TodoPage from './TodoPage';
import NotFoundPage from './NotFoundPage';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/task/:id" element={<TodoPage />} />
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

// $ json-server --watch src/db.json --port 3005
