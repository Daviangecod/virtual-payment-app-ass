import React, { useEffect, useState } from 'react';

function UserManagement() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/users')
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error(err));
  }, []);

  const deleteUser = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/users/${id}`, { method: 'DELETE' });
      const data = await res.json();
      alert(data.message);
      setUsers(users.filter(user => user.id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">User Management</h2>
      <ul>
        {users.map(user => (
          <li key={user.id} className="flex justify-between items-center border-b py-2">
            <span>{user.email}</span>
            <button
              onClick={() => deleteUser(user.id)}
              className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-800"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserManagement;
