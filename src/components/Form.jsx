import { useState, useEffect } from 'react'

const Form = ({ data, onAdd, onEdit }) => {

    // console.log(data)

    const [todo, setTodo] = useState({
        task: '',
        isCompleted: false,
    })

    useEffect(() => {
        if (data) {
            setTodo(data);
        }
    }, [data]);

    const handleChange = (e) => {
        setTodo({
            ...todo,
            [e.target.id]: e.target.value,
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!todo.task.trim()) return;

        // kirim data ke app / parentnya
        if (!data) {
            onAdd(todo);
        } else {
            onEdit(data.id, todo.task)
        }


        // Reset Form
        setTodo({
            task: '',
            isCompleted: false
        })
    }


    return (
        <div className='py-6'>
            <h2 className='text-2xl font-medium mb-4'>Form Todo</h2>
            <form onSubmit={handleSubmit} className='w-1/2 shadow-lg rounded-lg p-6'>
                <div className='flex flex-col'>
                    <label htmlFor="task">Todo</label>
                    <input type="text" id='task' placeholder='Masukan Todo' onChange={handleChange} value={todo.task} />
                </div>
                <div>
                    <button type='submit'>Kirim</button>
                </div>
            </form>
        </div>
    )
}

export default Form