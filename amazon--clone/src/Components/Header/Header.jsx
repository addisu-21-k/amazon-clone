import React from 'react'
import logo from '../../../public/pngimamazon_logo1.png'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AddLocationIcon from '@mui/icons-material/AddLocation';
import SearchIcon from '@mui/icons-material/Search';
import Classes from './Header.module.css';
import flag from '../../assets/flag.jfif'
import LowerHeader from '../LowerHeader/LowerHeader';

function Header() {
  return (
    <>

    <header className={Classes.header_container}>
      
      {/* Logo + Location */}
      <div className={Classes.logo_container}>
        <a href="">
          <img src={logo} alt="amazon logo" className={Classes.logo} />
        </a>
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
        <a href="" className={Classes.account}>
          <p>Hello, Sign in</p>
          <span>Account & Lists</span>
        </a>

        {/* Orders */}
        <a href="" className={Classes.orders}>
          <p>Returns</p>
          <span>& Orders</span>
        </a>

        {/* Cart */}
        <a href="" className={Classes.cart}>
          <ShoppingCartIcon />
          <span className={Classes.cart_count}>0</span>
        </a>
      </div>
    </header>
    <LowerHeader/>
    </>
  )
}

export default Header
