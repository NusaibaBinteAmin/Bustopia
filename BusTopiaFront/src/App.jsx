
import './App.css'
import { Login } from './Pages/Login/Login'
import { Register } from './Pages/Register/Register'
import { Home } from './Pages/Home/Home'
import { GoogleCallback } from './Pages/OAuth/GoogleCallback'
import { ProtectedRoute } from './components/ProtectedRoute/ProtectedRoute'
import { Routes,Route } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { ForgotPassword } from './Pages/forgotPassword/forgotPassword'
import { ResetPassword } from './Pages/ResetPassword/ResetPassword'

function App() {
  
  return (
    <>
      <Routes>
        <Route path="/" element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }></Route>
        <Route path="/login" element={<Login></Login>}></Route>
        <Route path="/register" element={<Register></Register>}></Route>
        <Route path="/oauth/callback" element={<GoogleCallback></GoogleCallback>}></Route>
        <Route path="/forgot-password" element={<ForgotPassword></ForgotPassword>}></Route>
        <Route path='/reset-password/:id' element={<ResetPassword></ResetPassword>}></Route>
      </Routes>
      <ToastContainer 
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </>
  )
}

export default App
