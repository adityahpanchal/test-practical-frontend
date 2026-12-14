import { useEffect, useState } from "react"
import { SaveButton } from "../components/Button"
import { api } from "../lib/api"

function Task() {
    const [taskData, setTaskData] = useState < { title: string, description: string, status: string, employeeId: string } > ({ title: '', description: '', status: '', employeeId: '' })
    const [items, setItems] = useState < any[] > ([]);
    const [employees, setEmployees] = useState < any[] > ([]);

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        try {
            const { item } = await api('/task', { method: 'POST', body: JSON.stringify(taskData) }) as any
            setItems((prev) => [...prev, item])
            setTaskData({ title: '', description: '', status: '', employeeId: '' })
        } catch (err) {
            // setError((err as Error).message)
        } finally {
            // setBusy(false)
        }
    }

    useEffect(() => {
        const fetchTasks = async () => {
            try {
                const data = await api('/task', { method: 'GET' }) as any
                setItems(data)
            } catch (err) {
                // setError((err as Error).message)
            }
        }

        fetchTasks()

        const fetchEmployees = async () => {
            try {
                const data = await api('/employee', { method: 'GET' }) as any
                setEmployees(data)

            } catch (err) {
                // setError((err as Error).message)
            }
        }

        fetchEmployees()
    }, [])

    return (
        <>
            <form className="max-w-sm mx-auto">
                  <div className="mb-5">
                      <label className="block mb-2.5 text-sm font-medium text-heading">Select Employee</label>
                        <select onChange={(e) => setTaskData({...taskData, employeeId: e.target.value})} className="block w-full px-3 py-2.5 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand shadow-xs placeholder:text-body">
                            <option selected>Choose an employee</option>
                            {employees?.map((employee: any) => (
                                <option key={employee._id} value={employee._id}>
                                    {employee.name}
                                </option>
                            ))}
                        </select>
                    <label className="block mb-2.5 text-sm font-medium text-heading">Task Status</label>
                    <input onChange={(e) => setTaskData({...taskData, status: e.target.value})} type="text" id="task-status" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="Enter task status" required />
                </div>
                <div className="mb-5">
                    <label className="block mb-2.5 text-sm font-medium text-heading">Task Title</label>
                    <input onChange={(e) => setTaskData({...taskData, title: e.target.value})} type="text" id="task-title" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="Enter task title" required />
                </div>
                <div className="mb-5">
                    <label className="block mb-2.5 text-sm font-medium text-heading">Task Description</label>
                    <input onChange={(e) => setTaskData({...taskData, description: e.target.value})} type="text" id="task-description" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="Enter task description" required />
                </div>
                 <div className="mb-5">
                      <label className="block mb-2.5 text-sm font-medium text-heading">Task Status</label>
                        <select onChange={(e) => setTaskData({...taskData, status: e.target.value})} className="block w-full px-3 py-2.5 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand shadow-xs placeholder:text-body">
                            <option selected>Choose a status</option>
                            <option value="PENDING">PENDING</option>
                            <option value="IN PROGRESS">IN PROGRESS</option>
                            <option value="COMPLETED">COMPLETED</option>
                        </select>
                </div>
                <SaveButton onClick={(e) => onSubmit(e)} />
            </form>

            <br />
            <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default mt-10">
                <table className="w-full text-sm text-left rtl:text-right text-body">
                    <thead className="text-sm text-body bg-neutral-secondary-soft border-b rounded-base border-default">
                        <tr>
                            <th scope="col" className="px-6 py-3 font-medium">
                                Task Title
                            </th>
                            <th scope="col" className="px-6 py-3 font-medium">
                                Task Description
                            </th>
                            <th scope="col" className="px-6 py-3 font-medium">
                                Task Status
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            items?.map((item, index) => (
                                <tr key={index} className="bg-neutral-primary border-b border-default">
                                    <th scope="row" className="px-6 py-4 font-medium text-heading whitespace-nowrap">
                                        {item.title}
                                    </th>
                                    <td className="px-6 py-4">
                                        {item.description}
                                    </td>
                                    <td className="px-6 py-4">
                                        {item.status}
                                    </td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </div>

        </>
    )
}

export default Task