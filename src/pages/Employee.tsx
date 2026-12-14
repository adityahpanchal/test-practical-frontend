import { useEffect, useState } from "react"
import { SaveButton } from "../components/Button"
import { api } from "../lib/api"

function Employee() {
    const [employeeData, setEmployeeData] = useState < { name: string; email: string; designation: string } > ({ name: '', email: '', designation: '' })
    const [items, setItems] = useState < any[] > ([]);

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        try {
            const { item } = await api('/employee', { method: 'POST', body: JSON.stringify(employeeData) }) as any
            setItems((prev) => [...prev, item])
            setEmployeeData({ name: '', email: '', designation: '' })
        } catch (err) {
            // setError((err as Error).message)
        } finally {
            // setBusy(false)
        }
    }

    useEffect(() => {
        const fetchEmployees = async () => {
            try {
                const data = await api('/employee', { method: 'GET' }) as any
                setItems(data)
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
                    <label className="block mb-2.5 text-sm font-medium text-heading">Employee Name</label>
                    <input onChange={(e) => setEmployeeData({...employeeData, name: e.target.value})} type="text" id="employee-name" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="Enter employee name" required />
                </div>
                <div className="mb-5">
                    <label className="block mb-2.5 text-sm font-medium text-heading">Employee Email</label>
                    <input onChange={(e) => setEmployeeData({...employeeData, email: e.target.value})} type="email" id="employee-email" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="Enter employee email" required />
                </div>
                 <div className="mb-5">
                    <label className="block mb-2.5 text-sm font-medium text-heading">Designation</label>
                    <input onChange={(e) => setEmployeeData({...employeeData, designation: e.target.value})} type="text" id="employee-designation" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="Enter employee designation" required />
                </div>
                <SaveButton onClick={(e) => onSubmit(e)} />
            </form>

            <br />
            <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default mt-10">
                <table className="w-full text-sm text-left rtl:text-right text-body">
                    <thead className="text-sm text-body bg-neutral-secondary-soft border-b rounded-base border-default">
                        <tr>
                            <th scope="col" className="px-6 py-3 font-medium">
                                Employee Name
                            </th>
                            <th scope="col" className="px-6 py-3 font-medium">
                                Employee Email
                            </th>
                            <th scope="col" className="px-6 py-3 font-medium">
                                Designation
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            items?.map((item, index) => (
                                <tr key={index} className="bg-neutral-primary border-b border-default">
                                    <th scope="row" className="px-6 py-4 font-medium text-heading whitespace-nowrap">
                                        {item.name}
                                    </th>
                                    <td className="px-6 py-4">
                                        {item.email}
                                    </td>
                                    <td className="px-6 py-4">
                                        {item.designation}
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

export default Employee