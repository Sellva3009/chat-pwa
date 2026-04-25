import './profile.css'
import Detail from '../detail/Detail'
import Menu from '../men/Menu'
import backBtn from "../../images/back.png";

const Profile = () => {
  const handleBack = () => {
    window.history.back();
  }
  
  return (
    <div className='profile'>
      <button onClick={handleBack} className='backBtn'>
        <img width={25} height={25} src={backBtn} alt="Back" />
      </button>
      <Detail />
    </div>
  )
}

export default Profile
