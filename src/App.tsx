import { useState } from 'react'
import './App.css'
import SideBar from './components/Sidebar'
import Task from './pages/Task'
import Employee from './pages/Employee'

function App() {
  const [activeTab, setActiveTab] = useState<'employees' | 'tasks'>('employees')

  return (
    <>
      <div className="md:flex">
        <SideBar setActiveTab={setActiveTab} />
        <div className="p-6 bg-neutral-secondary text-medium text-body rounded-base w-full">
          <h3 className="text-lg font-semibold text-heading mb-4">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Tab</h3>
          {activeTab === 'employees' && <Employee />}
          {activeTab === 'tasks' && <Task />}
        </div>
      </div>


    </>
  )
}

export default App
