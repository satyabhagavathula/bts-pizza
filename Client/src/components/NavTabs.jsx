import { useState } from 'react'
import Menu from '../pages/Menu.jsx'
import Locations from '../pages/Locations.jsx'
import Offers from '../pages/Offers.jsx'
import Reservation from '../pages/Reservation.jsx'
import About from '../pages/About.jsx'

const tabs = ['Menu', 'Locations', 'Offers', 'Reservation', 'About']

export default function NavTabs() {
  const [activeTab, setActiveTab] = useState('Menu')

  const renderTab = () => {
    switch (activeTab) {
      case 'Menu':
        return <Menu />
      case 'Locations':
        return <Locations />
      case 'Offers':
        return <Offers />
      case 'Reservation':
        return <Reservation />
      case 'About':
        return <About />
      default:
        return <Menu />
    }
  }

  return (
    <div className="app-container">
      <header className="header">
        <h1>BT&apos;s Pizza</h1>
      </header>

      <nav className="tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`tab-button ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </nav>

      <main className="content">{renderTab()}</main>
    </div>
  )
}
