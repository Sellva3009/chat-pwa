import { Link } from 'react-router-dom';
import './menu.css';

const Menu = () => {
  return (
    <div className='menu'>
      <Link to="/" className='menu-item'>Chat</Link>
      <Link to="/profile" className='menu-item'>Profile</Link>
    </div>
  )
}

export default Menu
