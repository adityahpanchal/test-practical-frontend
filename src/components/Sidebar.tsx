// import type { Component } from "react"

function SideBar(props: { setActiveTab: (tab: 'employees' | 'tasks') => void }) {
    return (
        <>
            <ul className="flex-column space-y space-y-4 text-sm font-medium text-body md:me-4 mb-4 md:mb-0 mt-10">
             <li>
                    <a href="#" className="inline-flex items-center px-4 py-3 rounded-base hover:text-heading hover:bg-neutral-secondary-soft w-full" onClick={(e) => {
                        e.preventDefault()
                        props.setActiveTab('employees')
                    }}>
                        Employees
                    </a>
                </li>
                <li>
                    <a href="#" className="inline-flex items-center px-4 py-3 rounded-base hover:text-heading hover:bg-neutral-secondary-soft w-full" onClick={(e) => {
                        e.preventDefault()
                        props.setActiveTab('tasks')
                    }}>
                        Tasks
                    </a>
                </li>
            </ul>
        </>
    )
}

export default SideBar