import { useState } from 'react';
import './login.css'
import { toast } from 'react-toastify';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from '../../lib/firebase';
import { doc, setDoc } from 'firebase/firestore';
import uploadToCloudinary from '../../services/cloudinary';
import { Link } from 'react-router-dom';
import Logo from '../../images/logo.png';

const Login = () => {
  const [loading, setLoading] = useState(false);
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);
    const {email, password} = Object.fromEntries(formData);
    try {
      const res = await signInWithEmailAndPassword(auth, email, password);

      toast.success('Logged-in Successfully');
    } catch(err) {
      toast.error(err.message);
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login">
        <div className='item'>
          <img src={Logo} alt="Logo" className='logo' />
          <h2>Welcome back</h2>
          <form onSubmit={handleLogin}>
            <input type="text" placeholder='Email' name="email" />
            <input type="password" placeholder="Password" name="password" />
            <button disabled={loading}>{loading ? 'Loading...' : 'Sign In'}</button>
          </form>
        </div>
        <p className='register-link'>New User? <Link to="/register">Sign Up</Link></p>
        {/* <div className="separator"></div> */}
        {/* <div className="item">
            <h2>Create an Account</h2>
            <form onSubmit={handleRegister}>
                <label htmlFor="file">
                  <img src={avatar.url || './avatar.png'} alt="" />
                  Upload a image
                </label>
                <input type="file" id='file' style={{ display: 'none' }} onChange={handleAvatar} />
                <input type="text" placeholder='Username' name='username' />
                <input type="text" placeholder='Email' name="email" />
                <input type="password" placeholder="Password" name="password" />
                <button disabled={loading}>{loading? 'Loading...' : 'Sign Up'}</button>
          </form>
        </div> */}
    </div>
  )
}

export default Login
