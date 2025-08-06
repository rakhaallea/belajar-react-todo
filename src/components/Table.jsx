

const Table = ({ data, showForm, showStatus, doneHandle, editHandle, deleteHandle }) => {
    const handleShowForm = () => {
        showStatus ? showForm(false) : showForm(true);
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-medium mb-4">My Task</h2>
                <button className="px-4 py-2 bg-blue-500 rounded-lg text-white cursor-pointer" onClick={handleShowForm}>Add New</button>
            </div>
            <table className='table-auto border-collapse border border-gray-400 w-full'>
                <thead className="bg-gray-400 text-gray-50">
                    <tr>
                        <th className='border border-gray-300 px-4 py-2 w-12'>No</th>
                        <th className='border border-gray-300 px-4 py-2 w-2/4'>Todo</th>
                        <th className='border border-gray-300 px-4 py-2 w-1/4'>Status</th>
                        <th className='border border-gray-300 px-4 py-2 w-40'>Action</th>

                    </tr>
                </thead>
                <tbody>
                    {data.map((item, index) => (
                        item ? (
                            <tr className="bg-gray-700 text-gray-200 text-center" key={item.id} >
                                <td className='border border-gray-300 py-2'>{index + 1}</td>
                                <td className='border border-gray-300 py-2'>{item.task}</td>
                                <td className='border border-gray-300 py-2'>{item.isCompleted ? 'Completed' : 'Not Completed'}</td>
                                <td className='border border-gray-300 py-2'>
                                    <div className="flex gap-2 justify-center">
                                        <button onClick={() => doneHandle(item.id)}>Done</button>
                                        <button onClick={() => editHandle(item.id)}>Edit</button>
                                        <button onClick={() => deleteHandle(item.id)}>Delete</button>
                                    </div>
                                </td>
                            </tr>
                        ) : null
                    ))}
                </tbody>
            </table>

        </div >
    )
}

export default Table