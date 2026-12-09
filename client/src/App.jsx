import { Navigate, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import ArticlePage from './components/ArticlePage';
import ArticlesIndex from './components/ArticlesIndex';
import ResumePage from './components/ResumePage';
import TaskTrackerPage from './components/TaskTrackerPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/article" element={<ArticlesIndex />} />
      <Route path="/articles" element={<Navigate to="/article" replace />} />
      <Route path="/article/:slug" element={<ArticlePage />} />
      <Route path="/resume" element={<ResumePage />} />
      <Route path="/project/okr-task-tracker" element={<TaskTrackerPage />} />
    </Routes>
  );
}

export default App;
