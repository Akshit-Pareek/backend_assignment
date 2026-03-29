import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import { Plus, ListTodo } from 'lucide-react';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null);

    const fetchTasks = async () => {
        setLoading(true);
        try {
            const response = await fetch('http://localhost:5000/api/v1/tasks', {
                headers: { 'Authorization': `Bearer ${user.accessToken}` }
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.error || 'Failed to fetch tasks');
            setTasks(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, [user.accessToken]);

    const handleCreateTask = async (taskData) => {
        try {
            const response = await fetch('http://localhost:5000/api/v1/tasks', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${user.accessToken}`
                },
                body: JSON.stringify(taskData)
            });
            if (!response.ok) throw new Error('Failed to create task');
            fetchTasks(); 
            setIsModalOpen(false);
        } catch (err) {
            alert(err.message);
        }
    };

    const handleUpdateTask = async (id, taskData) => {
        try {
            const response = await fetch(`http://localhost:5000/api/v1/tasks/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${user.accessToken}`
                },
                body: JSON.stringify(taskData)
            });
            if (!response.ok) throw new Error('Failed to update task');
            fetchTasks();
            setIsModalOpen(false);
            setEditingTask(null);
        } catch (err) {
            alert(err.message);
        }
    };

    const handleDeleteTask = async (id) => {
        if (!window.confirm('Are you sure you want to delete this task?')) return;
        try {
            const response = await fetch(`http://localhost:5000/api/v1/tasks/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${user.accessToken}` }
            });
            if (!response.ok) throw new Error('Failed to delete task');
            fetchTasks();
        } catch (err) {
            alert(err.message);
        }
    };

    const openCreateModal = () => {
        setEditingTask(null);
        setIsModalOpen(true);
    };

    const openEditModal = (task) => {
        setEditingTask(task);
        setIsModalOpen(true);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-72 h-72 rounded-full bg-indigo-500/20 blur-3xl opacity-50 pointer-events-none"></div>
            <div className="absolute bottom-40 left-0 -ml-20 w-60 h-60 rounded-full bg-purple-500/10 blur-3xl opacity-50 pointer-events-none"></div>

            <div className="md:flex md:items-center md:justify-between mb-10 relative z-10">
                <div className="flex-1 min-w-0">
                    <h2 className="text-3xl font-bold leading-tight text-white mb-2">
                        My Tasks
                    </h2>
                    <p className="text-gray-400">Manage your projects and track progress</p>
                </div>
                <div className="mt-5 flex md:mt-0 md:ml-4">
                    <button
                        onClick={openCreateModal}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-indigo-500 transition-all duration-300 transform hover:-translate-y-0.5"
                    >
                        <Plus size={18} />
                        Create New Task
                    </button>
                </div>
            </div>

            {error && (
                <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-8 backdrop-blur-sm">
                    <div className="flex items-center">
                        <p className="text-sm font-medium text-red-400">{error}</p>
                    </div>
                </div>
            )}

            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-500"></div>
                </div>
            ) : tasks.length === 0 ? (
                <div className="text-center py-24 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm shadow-xl relative z-10 flex flex-col items-center justify-center">
                    <div className="w-20 h-20 bg-indigo-500/10 rounded-full flex items-center justify-center mb-5 border border-indigo-500/20">
                        <ListTodo size={32} className="text-indigo-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-200 mb-2">No tasks available</h3>
                    <p className="text-gray-400 max-w-sm mb-6">You're all caught up! Create a new task to get started on your next project.</p>
                    <button
                        onClick={openCreateModal}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 hover:border-indigo-500/40 transition-all duration-300"
                    >
                        <Plus size={16} />
                        Add your first task
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 relative z-10">
                    {tasks.map(task => (
                        <TaskCard
                            key={task.id}
                            task={task}
                            onEdit={() => openEditModal(task)}
                            onDelete={() => handleDeleteTask(task.id)}
                            onStatusChange={(newStatus) => handleUpdateTask(task.id, { status: newStatus })}
                        />
                    ))}
                </div>
            )}

            {isModalOpen && (
                <TaskModal
                    task={editingTask}
                    onClose={() => setIsModalOpen(false)}
                    onSubmit={editingTask ? (data) => handleUpdateTask(editingTask.id, data) : handleCreateTask}
                />
            )}
        </div>
    );
};

export default Dashboard;
