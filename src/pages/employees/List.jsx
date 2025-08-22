import React, { useState } from 'react'
import { Search, Plus, Filter, MoreHorizontal, Mail, Phone } from 'lucide-react'

const employees = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john.doe@company.com',
    phone: '+1 (555) 123-4567',
    department: 'Engineering',
    position: 'Senior Developer',
    status: 'Active',
    joinDate: '2023-01-15',
    avatar: null,
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    email: 'sarah.johnson@company.com',
    phone: '+1 (555) 234-5678',
    department: 'Marketing',
    position: 'Marketing Manager',
    status: 'Active',
    joinDate: '2022-11-08',
    avatar: null,
  },
  {
    id: 3,
    name: 'Mike Wilson',
    email: 'mike.wilson@company.com',
    phone: '+1 (555) 345-6789',
    department: 'Sales',
    position: 'Sales Representative',
    status: 'Active',
    joinDate: '2023-03-22',
    avatar: null,
  },
  {
    id: 4,
    name: 'Emily Chen',
    email: 'emily.chen@company.com',
    phone: '+1 (555) 456-7890',
    department: 'HR',
    position: 'HR Specialist',
    status: 'On Leave',
    joinDate: '2022-09-14',
    avatar: null,
  },
  {
    id: 5,
    name: 'David Brown',
    email: 'david.brown@company.com',
    phone: '+1 (555) 567-8901',
    department: 'Engineering',
    position: 'Frontend Developer',
    status: 'Active',
    joinDate: '2023-05-10',
    avatar: null,
  },
]

const departments = ['All', 'Engineering', 'Marketing', 'Sales', 'HR', 'Finance']
const statuses = ['All', 'Active', 'On Leave', 'Inactive']

export default function EmployeesList() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('All')
  const [selectedStatus, setSelectedStatus] = useState('All')

  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch = 
      employee.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      employee.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      employee.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      employee.position.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesDepartment = selectedDepartment === 'All' || employee.department === selectedDepartment
    const matchesStatus = selectedStatus === 'All' || employee.status === selectedStatus
    
    return matchesSearch && matchesDepartment && matchesStatus
  })

  const getStatusBadge = (status) => {
    const baseClasses = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium'
    switch (status) {
      case 'Active':
        return `${baseClasses} bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400`
      case 'On Leave':
        return `${baseClasses} bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400`
      case 'Inactive':
        return `${baseClasses} bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400`
      default:
        return `${baseClasses} bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400`
    }
  }

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Employees</h1>
          <p className="mt-1 text-sm text-surface-500">
            Manage your team members and their information
          </p>
        </div>
        <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-brand-600 hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500">
          <Plus className="h-4 w-4 mr-2" />
          Add Employee
        </button>
      </div>

      {/* Filters and search */}
      <div className="bg-background border border-border rounded-lg p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-surface-400" />
            </div>
            <input
              type="text"
              placeholder="Search employees..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-border rounded-md leading-5 bg-background text-foreground placeholder-surface-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 sm:text-sm"
            />
          </div>

          {/* Department filter */}
          <div>
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="block w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 sm:text-sm"
            >
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept === 'All' ? 'All Departments' : dept}
                </option>
              ))}
            </select>
          </div>

          {/* Status filter */}
          <div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="block w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 sm:text-sm"
            >
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status === 'All' ? 'All Statuses' : status}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results summary */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-surface-500">
          Showing {filteredEmployees.length} of {employees.length} employees
        </p>
      </div>

      {/* Employees grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEmployees.map((employee) => (
          <div
            key={employee.id}
            className="bg-background border border-border rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <div className="h-12 w-12 rounded-lg bg-brand-500 flex items-center justify-center">
                    <span className="text-sm font-medium text-white">
                      {getInitials(employee.name)}
                    </span>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-foreground truncate">
                    {employee.name}
                  </h3>
                  <p className="text-sm text-surface-500 truncate">
                    {employee.position}
                  </p>
                  <p className="text-xs text-surface-400">
                    {employee.department}
                  </p>
                </div>
              </div>
              <button className="text-surface-400 hover:text-surface-500">
                <MoreHorizontal className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4">
              <div className="flex items-center space-x-2">
                <span className={getStatusBadge(employee.status)}>
                  {employee.status}
                </span>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              <div className="flex items-center text-sm text-surface-500">
                <Mail className="h-4 w-4 mr-2" />
                <span className="truncate">{employee.email}</span>
              </div>
              <div className="flex items-center text-sm text-surface-500">
                <Phone className="h-4 w-4 mr-2" />
                <span>{employee.phone}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-xs text-surface-400">
                Joined {new Date(employee.joinDate).toLocaleDateString()}
              </p>
            </div>
          </div>
        ))}
      </div>

      {filteredEmployees.length === 0 && (
        <div className="text-center py-12">
          <div className="text-surface-400">
            <Users className="mx-auto h-12 w-12" />
          </div>
          <h3 className="mt-2 text-sm font-medium text-foreground">No employees found</h3>
          <p className="mt-1 text-sm text-surface-500">
            Try adjusting your search or filter criteria.
          </p>
        </div>
      )}
    </div>
  )
}
