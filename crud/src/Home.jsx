import axios from 'axios';
import React, { useEffect, useState } from 'react'


const Home = () => {

    const [inputVal, setInputVal] = useState('');
    const [todos, setTodos] = useState([]);
    const [change, setChange] = useState([]);
    const [showEdit, setShowEdit] = useState(false);
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        getData()
    }, [change])

    const onAddClick = async () => {
        try {
            if(inputVal === ""){
                alert("Please enter a todo");
            }else{
                // create a object 
                let reqBody = {
                    todoName : inputVal
                }

                let apiResponse = await axios.post("http://localhost:3000/todo", reqBody);
                if(apiResponse.status === 201){
                    alert("Successfully Added");
                    setChange(apiResponse)
                }else{
                    alert("Something went wrong while adding todo")
                }

            }
        } catch (error) {
            console.log(error);
            alert("Failed to add todo");
        }
        // getData()
    }

    const getData = async () => {
        try {
            let apiResponse = await axios.get("http://localhost:3000/todo");
            if(apiResponse.status == 200){
                setTodos(apiResponse.data);
            }
        } catch (error) {
            console.log(error);
            alert("Failed to get todo list");
        }
    }

    const onDelete = async (id) => {
        try {
            let apiResponse = await axios.delete(`http://localhost:3000/todo/${id}`);
            console.log(apiResponse)
            if(apiResponse.status === 200){
                alert("Deleted Successfully");
                setChange(apiResponse);
            }
        } catch (error) {
            console.log(error);
            alert("something went wrong while Delting")
        }
    }

    const onEditTodo = async () => {
        try {
            let reqBody = {
                    todoName : inputVal
            }
            let apiResponse = await axios.put(`http://localhost:3000/todo/${editId}`, reqBody);
            console.log(apiResponse)
            if(apiResponse.status === 200){
                setShowEdit(false);
                setInputVal("");
                setEditId(null);
                setChange(apiResponse);
            }
        } catch (error) {
            console.log(error);
            alert("Failed to Edit todo");
        }
    }

  return (
    <section id='home' className='vh-100 pt-4'>
        <h1 className='display-3 fw-bold text-center text-success-emphasis'>Todo List</h1>
        <div className='d-flex justify-content-center'>
            <div id='homeContainer' className='w-50 border border-black rounded-5 shadow-lg'>
                <div className='d-flex justify-content-center mx-5 mt-5 mb-3 gap-4'>
                    <input className='form-control' value={inputVal} type="text" placeholder='Enter Todo' onChange={(e) => setInputVal(e.target.value)}/>
                    {
                        showEdit ? <button className='btn btn-lg btn-warning' onClick={onEditTodo}>Edit</button> : <button onClick={onAddClick} className='btn btn-lg btn-outline-success'>Add</button>
                    }
                </div>
                <div className='p-2'>
                    <table className='table table-dark table-bordered border-success table-striped-columns table-hover text-center'>
                        <thead className=''>
                            <tr>
                                <th >Id</th>
                                <th >Todos</th>
                                <th >Options</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                            todos.length>0 ? <>
                                    {
                                        todos.map((eachTodo) => (
                                            <tr>
                                                <td >{eachTodo.id}</td>
                                                <td >{eachTodo.todoName}</td>
                                                <td >
                                                    <button className='btn btn-warning' onClick={() => {
                                                        setInputVal(eachTodo.todoName);
                                                        setShowEdit(true);
                                                        setEditId(eachTodo.id)
                                                    }}>Edit</button>
                                                    <button className='ms-3 btn btn-danger'onClick={() => onDelete(eachTodo.id)}>Delete</button>
                                                </td>
                                            </tr>
                                        ))
                                    }
                            </> : <tr>
                                <td>-</td>
                                <td>Nothing added</td>
                                <td>-</td>
                            </tr>
                            
                            }
                            
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Home
