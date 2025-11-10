import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Profile from "./Profile";

export default function Users(){
    const Navigate = useNavigate();
    const [users,setUsers] = useState([]);
    const API_BASE = 'http://127.0.0.1:8000';
    // const API_BASE = 'https://pharmatrack-1-ys8a.onrender.com';
    // const API_BASE = 'https://pharmatrack-2-j2ek.onrender.com';

useEffect(()=>{
    fetchUsers();
},[])

async function fetchUsers() {
    try{
      const res = await fetch(`${API_BASE}/register/register/displayUsers/`);
      const data = await res.json();
      setUsers(data);
    }catch(err){
      console.log("Error fetching Users",err);
    }
}

    return (
        <div style={{padding:20}}>
            <Profile />
            <nav className="navbar">
                <h3>Users</h3>
                <button className="btn btn-success text-white p-2 px-3 fw-medium" 
                onClick={()=>Navigate('/admin/dashboard/adduser')}>+ Add User</button>
            </nav>
            <p>Dashboard / Users</p>

            <div className="card bg-light overflow-x-auto w-full">
                <table className="table table-striped">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Created date</th>
                            <th>State</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.length === 0?(
                            <tr>
                                <td colSpan={6}>No Users</td>
                            </tr>
                        ):(
                            users.map((u,i)=>(
                                <tr key={u.id}>
                                    <td>{u.username}</td>
                                    <td>{u.email}</td>
                                    <td>Admin</td>
                                    <td>{u.date_joined}</td>
                                    <td><button className="btn btn-success py-1 px-1 disabled">Active</button></td>
                                    <td>Actions</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}