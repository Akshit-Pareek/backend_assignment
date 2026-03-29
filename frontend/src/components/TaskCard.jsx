import React from 'react';
import { Pencil, Trash2, Clock, CheckCircle2, CircleDashed } from 'lucide-react';

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
    const getStatusConfig = (status) => {
        if (status === 'COMPLETED') return { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20', icon: <CheckCircle2 size={14} className="mr-1" /> };
        if (status === 'IN_PROGRESS') return { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20', icon: <Clock size={14} className="mr-1" /> };
        return { bg: 'bg-slate-500/10', text: 'text-slate-400', border: 'border-slate-500/20', icon: <CircleDashed size={14} className="mr-1" /> };
    };

    const statusConfig = getStatusConfig(task.status);

    return (
        <div className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 hover:border-indigo-500/50 hover:shadow-[0_8px_30px_rgba(99,102,241,0.15)] transition-all duration-300 transform hover:-translate-y-1">
            <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-semibold text-gray-100 truncate pr-4 group-hover:text-indigo-300 transition-colors">
                        {task.title}
                    </h3>
                    <span 
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border transition-colors ${statusConfig.bg} ${statusConfig.text} ${statusConfig.border}`}
                    >
                        {statusConfig.icon}
                        {task.status.replace('_', ' ')}
                    </span>
                </div>
                <p className="text-sm text-gray-400 line-clamp-3 min-h-[60px] leading-relaxed">
                    {task.description || "No description provided."}
                </p>
                
                <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4">
                    <div className="relative">
                        <select
                            value={task.status}
                            onChange={(e) => onStatusChange(e.target.value)}
                            className="appearance-none text-xs font-semibold tracking-wide text-gray-300 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 h-9 pl-3 pr-8 transition-colors outline-none cursor-pointer"
                        >
                            <option value="PENDING" className="bg-slate-800 text-gray-200">Pending</option>
                            <option value="IN_PROGRESS" className="bg-slate-800 text-gray-200">In Progress</option>
                            <option value="COMPLETED" className="bg-slate-800 text-gray-200">Completed</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                        </div>
                    </div>

                    <div className="flex space-x-2">
                        <button
                            onClick={onEdit}
                            className="p-2 border border-white/5 rounded-lg text-indigo-400 bg-indigo-500/10 hover:bg-indigo-500/20 hover:border-indigo-500/30 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-indigo-500"
                            title="Edit task"
                        >
                            <Pencil size={16} />
                        </button>
                        <button
                            onClick={onDelete}
                            className="p-2 border border-white/5 rounded-lg text-red-400 bg-red-500/10 hover:bg-red-500/20 hover:border-red-500/30 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-red-500"
                            title="Delete task"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TaskCard;
