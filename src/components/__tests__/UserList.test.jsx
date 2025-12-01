import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import UserList from '../UserList'

describe('UserList', () => {
  const mockUsers = [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
  ]
  
  const mockOnEdit = vi.fn()
  const mockOnDelete = vi.fn()

  beforeEach(() => {
    mockOnEdit.mockClear()
    mockOnDelete.mockClear()
  })

  test('renders empty state when no users', () => {
    render(<UserList users={[]} onEdit={mockOnEdit} onDelete={mockOnDelete} />)
    
    expect(screen.getByText(/no users found/i)).toBeInTheDocument()
  })

  test('renders user list with data', () => {
    render(<UserList users={mockUsers} onEdit={mockOnEdit} onDelete={mockOnDelete} />)
    
    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText('john@example.com')).toBeInTheDocument()
    expect(screen.getByText('Jane Smith')).toBeInTheDocument()
    expect(screen.getByText('jane@example.com')).toBeInTheDocument()
  })

  test('calls onEdit when edit button is clicked', async () => {
    const user = userEvent.setup()
    render(<UserList users={mockUsers} onEdit={mockOnEdit} onDelete={mockOnDelete} />)
    
    const editButtons = screen.getAllByText(/edit/i)
    await user.click(editButtons[0])
    
    expect(mockOnEdit).toHaveBeenCalledWith(mockUsers[0])
  })

  test('calls onDelete when delete button is clicked', async () => {
    const user = userEvent.setup()
    render(<UserList users={mockUsers} onEdit={mockOnEdit} onDelete={mockOnDelete} />)
    
    const deleteButtons = screen.getAllByText(/delete/i)
    await user.click(deleteButtons[0])
    
    expect(mockOnDelete).toHaveBeenCalledWith(1)
  })
})