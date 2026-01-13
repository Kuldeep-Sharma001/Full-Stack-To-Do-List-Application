
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import NavBar from './components/NavBar.jsx'
import AddTask from './components/addTask.jsx';
import List from './components/list.jsx';
import UpdateTask from './components/updateTask.jsx';
import Login from './components/Login.jsx';
import Signup from './components/signup.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
function App() {
  return (
    <>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <List />
              </ProtectedRoute>
            }
          />
          <Route
            path="/add"
            element={
              <ProtectedRoute>
                <AddTask />
              </ProtectedRoute>
            }
          />
          <Route
            path="/update/:id"
            element={
              <ProtectedRoute>
                <UpdateTask />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
export default App;