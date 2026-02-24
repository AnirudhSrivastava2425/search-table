import React from 'react'


const Table = ({ user, loading, error }) => {
    if(error){
        return <p>{error}</p>
    } 
    return (
        <div>
            <table
                border="1"
                cellPadding="12"
                style={{ width: "100%" }}
            >
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>City</th>
                        <th>Phone</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        loading ? <tr><td colSpan='4'>Loading...</td></tr>
                            : user.length===0? <tr><td colSpan='4'>No result found...</td></tr>
                            :
                            user.map((user) => (
                                <tr key={user.id}>
                                    <td>{user.name}</td>
                                    <td>{user.email}</td>
                                    <td>{user.address.city}</td>
                                    <td>{user.phone}</td>
                                </tr>
                            ))
                    }
                </tbody>
            </table>
        </div>
    )
}

export default Table
