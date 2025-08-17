import React, { useContext } from 'react'
import { Link } from 'react-router-dom';
import logo from '../../../public/amazon-logo-black.jpg'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AddLocationIcon from '@mui/icons-material/AddLocation';
import SearchIcon from '@mui/icons-material/Search';
import Classes from './Header.module.css';
import flag from '../../assets/flag.jfif'
import LowerHeader from '../LowerHeader/LowerHeader';
import { DataContext } from '../../DataProvider/DataProvider';
import {auth} from '../../Utility/firebase'
import { signOut } from 'firebase/auth';
function Header() {

  const [state,dispatch]=useContext(DataContext);
  const {user,basket}=state;
  const total=basket?.reduce((sum,item)=>{
    return item.amount + sum
  },0);
      
  return (
    <div className={Classes.fixed}>

    <header className={Classes.header_container}>
      
      {/* Logo + Location */}
      <div className={Classes.logo_container}>
        <Link to="/">
          <img src={logo} alt="amazon logo" className={Classes.logo} />
        </Link>
        <div className={Classes.location}>
          <span className={Classes.location_icon}>
            <AddLocationIcon />
          </span>
          <div>
            <p className={Classes.location_text}>Delivered to</p>
            <span className={Classes.location_country}>Ethiopia</span>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className={Classes.search}>
        <select className={Classes.search_select}>
          <option value="all">All</option>
        </select>
        <input type="text" className={Classes.search_input} />
        <button className={Classes.search_button}>
          <SearchIcon />
        </button>
      </div>

      {/* Right Side */}
      <div className={Classes.right_container}>
        
        {/* Flag + Language */}
        <div className={Classes.flag_container}>
          <img src={flag} alt="ethiopian flag" className={Classes.flag} />
          <select className={Classes.lang_select}>
            <option value="">En</option>
          </select>
        </div>

        {/* Account */}
        <Link to={!user && "/auth"} className={Classes.account}>
        {
          user?(
            <>
            <p>Hello, {user?.email?.split("@")[0]}</p>
            <span onClick={()=>auth.signOut()}>sign out</span>
            </>
            
            
          ):
          (
            <>
             <p>Hello, Sign in</p>
            <span>Account & Lists</span>
            </>
         
          )
        }
          
          
        </Link>

        {/* Orders */}
        <Link to="/orders" className={Classes.orders}>
          <p>Returns</p>
          <span>& Orders</span>
        </Link>

        {/* Cart */}
        <Link to="/cart" className={Classes.cart}>
          <ShoppingCartIcon />
          <span className={Classes.cart_count}>{total}</span>
        </Link>
      </div>
    </header>
    <LowerHeader/>
    </div>
  )
}

export default Header
