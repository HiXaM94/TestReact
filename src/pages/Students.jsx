import React, { useState } from 'react';
import './Pages.css';

import { initialStudents } from '../utils/studentData';

const Students = () => {
    const [students, setStudents] = useState(initialStudents);
    const [formData, setFormData] = useState({ name: '', rollNumber: '', course: '', status: 'Active' });
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isEditing) {
            setStudents(students.map(student =>
                student.id === editId ? { ...formData, id: editId } : student
            ));
            setIsEditing(false);
            setEditId(null);
        } else {
            const newStudent = { ...formData, id: Date.now() };
            setStudents([...students, newStudent]);
        }
        setFormData({ name: '', rollNumber: '', course: '', status: 'Active' });
    };

    const handleEdit = (student) => {
        setFormData(student);
        setIsEditing(true);
        setEditId(student.id);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to remove this student?')) {
            setStudents(students.filter(student => student.id !== id));
        }
    };

    return (
        <div className="page students-page">
            <div className="page-header">
                <h2>Student Management</h2>
                <p>Enroll and manage student records efficiently.</p>
            </div>

            <div className="students-container">
                {/* Form Section */}
                <div className="student-form-card">
                    <h3>{isEditing ? 'Edit Student' : 'Enroll New Student'}</h3>
                    <form onSubmit={handleSubmit} className="student-form">
                        <div className="form-group-row">
                            <div className="form-group">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    required
                                    placeholder="e.g. Jane Doe"
                                />
                            </div>
                            <div className="form-group">
                                <label>Roll Number</label>
                                <input
                                    type="text"
                                    name="rollNumber"
                                    value={formData.rollNumber}
                                    onChange={handleInputChange}
                                    required
                                    placeholder="e.g. 2024001"
                                />
                            </div>
                        </div>
                        <div className="form-group-row">
                            <div className="form-group">
                                <label>Course</label>
                                <select name="course" value={formData.course} onChange={handleInputChange} required>
                                    <option value="">Select Course</option>
                                    <option value="Computer Science">Computer Science</option>
                                    <option value="Mathematics">Mathematics</option>
                                    <option value="Physics">Physics</option>
                                    <option value="Chemistry">Chemistry</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Status</label>
                                <select name="status" value={formData.status} onChange={handleInputChange}>
                                    <option value="Active">Active</option>
                                    <option value="Inactive">Inactive</option>
                                </select>
                            </div>
                        </div>
                        <div className="form-actions">
                            <button type="submit" className="btn-primary">
                                {isEditing ? 'Update Student' : 'Enroll Student'}
                            </button>
                            {isEditing && (
                                <button type="button" className="btn-secondary" onClick={() => {
                                    setIsEditing(false);
                                    setFormData({ name: '', rollNumber: '', course: '', status: 'Active' });
                                }}>Cancel</button>
                            )}
                        </div>
                    </form>
                </div>

                {/* List Section */}
                <div className="student-list-card">
                    <h3>Enrolled Students ({students.length})</h3>
                    <div className="table-responsive">
                        <table className="students-table">
                            <thead>
                                <tr>
                                    <th>Roll No</th>
                                    <th>Name</th>
                                    <th>Course</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {students.length > 0 ? (
                                    students.map(student => (
                                        <tr key={student.id}>
                                            <td>{student.rollNumber}</td>
                                            <td>{student.name}</td>
                                            <td>{student.course}</td>
                                            <td>
                                                <span className={`status-badge ${student.status.toLowerCase()}`}>
                                                    {student.status}
                                                </span>
                                            </td>
                                            <td className="actions-cell">
                                                <button className="btn-icon edit" onClick={() => handleEdit(student)}>Edit</button>
                                                <button className="btn-icon delete" onClick={() => handleDelete(student.id)}>Delete</button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="empty-state">No students enrolled yet.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Students;
