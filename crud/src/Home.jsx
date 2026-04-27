import React from 'react'

const Home = () => {

    let onRead = () => {
        
    }


  return (
    <section>
        <h1 className='display-3 fw-bold text-center text-primary'>Todo List</h1>
        <div className='d-flex justify-content-center'>
            <div id='homeContainer' className='w-50 border border-black rounded-5'>
                <div className='d-flex justify-content-center m-5 gap-4'>
                    <input className='form-control' type="text" placeholder='Enter Todo' />
                    <button className='btn btn-outline-success'>Add</button>
                </div>
                <div className='p-3'>
                    <table className='table table-dark table-bordered border-primary table-striped-columns table-hover'>
                        <thead className='text-center'>
                            <tr>
                                <th colSpan={2}>Todos</th>
                                <th >Options</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td colSpan={2}>New Task asdfasdfafadfasdfsdfasdfasdf</td>
                                <td>
                                    <button className='btn btn-warning'>Edit</button>
                                    <button className='ms-3 btn btn-danger'>Delete</button>
                                </td>
                            </tr>
                            <tr>
                                <td colSpan={2}>New </td>
                                <td >
                                    <button className='btn btn-warning'>Edit</button>
                                    <button className='ms-3 btn btn-danger'>Delete</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Home