import { Routes, Route, Navigate } from 'react-router-dom';
import SideBar from './components/SideBar';
import HomePage from './components/HomePage';
import TasksPage from './components/TasksPage';

const selectedPageCookie = decodeURIComponent(
  document.cookie
    .split('; ')
    .find(cookie => cookie.startsWith('selectedPage='))
    ?.split('=')[1] ?? 'home'
);

function App() {
  return (
    <>
      <SideBar />

      <Routes>
        <Route path='/' element={<Navigate to={`/${selectedPageCookie}`} replace />} />
        <Route path='/home' element={<HomePage />} />
        <Route path='/tasks' element={<TasksPage />} />
      </Routes>
    </>
  )
};

export default App;
