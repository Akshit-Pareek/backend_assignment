import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const TaskModal = ({ task, onClose, onSubmit }) => {
    const [formData, setFormData] = useState({ title: '', description: '', status: 'PENDING' });
    const [isAnimating, setIsAnimating] = useState(false);

    useEffect(() => {
        setIsAnimating(true);
        if (task) {
            setFormData({
                title: task.title,
                description: task.description || '',
                status: task.status
            });
        }
    }, [task]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.title) return alert('Title is required');
        onSubmit(formData);
    };

    const handleClose = () => {
        setIsAnimating(false);
        setTimeout(onClose, 200);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
            <div 
                className={`fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${isAnimating ? 'opacity-100' : 'opacity-0'}`} 
                onClick={handleClose}
                aria-hidden="true"
            ></div>

            <div 
                className={`relative w-full max-w-lg mx-4 transform transition-all duration-300 ease-out ${
                    isAnimating ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-4'
                }`}
            >
                <div className="bg-slate-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden ring-1 ring-white/5">
                    <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/5">
                        <h3 className="text-xl font-semibold text-gray-100" id="modal-title">
                            {task ? 'Edit Task' : 'Create New Task'}
                        </h3>
                        <button 
                            onClick={handleClose}
                            className="text-gray-400 hover:text-white hover:bg-white/10 p-2 rounded-full transition-colors focus:outline-none"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="p-6">
                        <div className="space-y-5">
                            <div>
                                <label htmlFor="title" className="block text-sm font-medium text-gray-300 mb-1">Title</label>
                                <input
                                    type="text"
                                    name="title"
                                    id="title"
                                    required
                                    value={formData.title}
                                    onChange={handleChange}
                                    placeholder="e.g., Update landing page"
                                    className="block w-full bg-white/5 border border-white/10 text-white placeholder-gray-500 rounded-lg py-2.5 px-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all sm:text-sm"
                                />
                            </div>
                            
                            <div>
                                <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-1">Description</label>
                                <textarea
                                    id="description"
                                    name="description"
                                    rows="4"
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="Add more details about this task..."
                                    className="block w-full bg-white/5 border border-white/10 text-white placeholder-gray-500 rounded-lg py-2.5 px-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all sm:text-sm resize-none"
                                ></textarea>
                            </div>
                            
                            <div>
                                <label htmlFor="status" className="block text-sm font-medium text-gray-300 mb-1">Status</label>
                                <div className="relative">
                                    <select
                                        id="status"
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                        className="appearance-none block w-full bg-white/5 border border-white/10 text-white rounded-lg py-2.5 pl-3 pr-10 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all sm:text-sm cursor-pointer"
                                    >
                                        <option value="PENDING" className="bg-slate-800 text-white">Pending</option>
                                        <option value="IN_PROGRESS" className="bg-slate-800 text-white">In Progress</option>
                                        <option value="COMPLETED" className="bg-slate-800 text-white">Completed</option>
                                    </select>
                                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-400">
                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 flex flex-row-reverse gap-3">
                            <button
                                type="submit"
                                className="inline-flex justify-center items-center px-5 py-2.5 rounded-lg border border-transparent shadow-sm shadow-indigo-500/30 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-indigo-500 transition-all"
                            >
                                {task ? 'Save Changes' : 'Create Task'}
                            </button>
                            <button
                                type="button"
                                onClick={handleClose}
                                className="inline-flex justify-center items-center px-5 py-2.5 rounded-lg border border-white/10 text-sm font-medium text-gray-300 bg-white/5 hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-gray-500 transition-all"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default TaskModal;
