import React from 'react'
import MenuIcon from '@mui/icons-material/Menu';
import Classes from './LowerHeader.module.css';

function LowerHeader() {
  return (
    <div className={Classes.lower_header}>
      <ul className={Classes.nav_list}>
        <li className={Classes.menu_item}>
          <MenuIcon className={Classes.menu_icon} />
          <p>All</p>
        </li>
        <li>Today's Deals</li>
        <li>Customer Service</li>
        <li>Registry</li>
        <li>Gift Cards</li>
        <li>Sell</li>
      </ul>
    </div>
  )
}

export default LowerHeader;
