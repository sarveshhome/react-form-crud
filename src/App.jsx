import { useState } from 'react'
import UserForm from './components/UserForm'
import UserList from './components/UserList'
import './App.css'

function App() {
  const [users, setUsers] = useState([])
  const [editingUser, setEditingUser] = useState(null)

  const addUser = (userData) => {
    const newUser = {
      id: Date.now(),
      ...userData
    }
    setUsers([...users, newUser])
  }

  const updateUser = (userData) => {
    setUsers(users.map(user => 
      user.id === editingUser.id ? { ...editingUser, ...userData } : user
    ))
    setEditingUser(null)
  }

  const deleteUser = (id) => {
    setUsers(users.filter(user => user.id !== id))
  }

  const handleEdit = (user) => {
    setEditingUser(user)
  }

  const handleSubmit = (data) => {
    if (editingUser) {
      updateUser(data)
    } else {
      addUser(data)
    }
  }

  return (
    <div className="app">
      <h1>User Management</h1>
      <div className="form-section">
        <h2>{editingUser ? 'Edit User' : 'Add New User'}</h2>
        <UserForm 
          onSubmit={handleSubmit}
          initialData={editingUser}
          isEditing={!!editingUser}
        />
        {editingUser && (
          <button onClick={() => setEditingUser(null)} className="cancel-btn">
            Cancel Edit
          </button>
        )}
      </div>
      <UserList 
        users={users}
        onEdit={handleEdit}
        onDelete={deleteUser}
      />
    </div>
  )
}

export default App
