import './register.css';
import { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';

import { toast } from 'react-toastify';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../../lib/firebase';
import uploadToCloudinary from '../../services/cloudinary';
import { Link, useNavigate } from 'react-router-dom';
import Logo from '../../images/logo.png';

const Register = () => {
    const [loading, setLoading] = useState(false);
        const navigate = useNavigate();
      const [avatar, setAvatar] = useState({
        file: null,
        url: '',
        uploadedUrl: ""
    })

    const handleAvatar = async (e) => {
    const file = e.target.files[0];

    if (file) {
        const previewUrl = URL.createObjectURL(file);

        const uploadedUrl = await uploadToCloudinary(file);

        setAvatar({
            file: file,
            url: previewUrl,
            uploadedUrl
        })
        console.log('uploadAvatar', uploadedUrl)
        }
    }

    const handleRegister = async (e) => {
        setLoading(true)
        e.preventDefault();
        const formData = new FormData(e.target);
    
        const {username, email, password} = Object.fromEntries(formData);
    
        if (!avatar.uploadedUrl) {
          toast.error("Please upload avatar first");
          return;
        }
    
       try {
        const res = await createUserWithEmailAndPassword(auth, email, password);
    
        await setDoc(doc(db, 'users', res.user.uid), {
          avatar: avatar.uploadedUrl,
          username,
          email,
          id: res.user.uid,
          blocked: [],
        });
    
        await setDoc(doc(db, 'userchats', res.user.uid), {
          chats: [],
        });
    
        toast.success('Account created! You can login now');
        navigate('/');
       } catch(err) {
        console.log(err);
        toast.error(err.message);
       } finally {
        setLoading(false)
       }
    }
  return (
    <div className="register">
        <div className="item">
            <img src={Logo} alt="Logo" className='logo' />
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
            <p className='login-link'>Already have an account? <Link to="/">Sign In</Link></p>
            </div>

    </div>
  )
}

export default Register
