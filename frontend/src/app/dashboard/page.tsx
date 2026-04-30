"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { io, Socket } from 'socket.io-client';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Mascot } from '@/components/3d/Mascot';
import { CheckCircle2, Clock, BookOpen, Plus, X } from 'lucide-react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { useStore } from '@/store/useStore';

export default function Dashboard() {
  const router = useRouter();
  const { user, tasks, setUser, setTasks, addTask, updateTask, updateUserPoints } = useStore();
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', type: 'homework', time: '' });

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      router.push('/');
      return;
    }
    const parsedUser = JSON.parse(storedUser);
    setUser(parsedUser);

    const newSocket = io('http://localhost:5000', { withCredentials: true });
    setSocket(newSocket);

    newSocket.on('connect', () => {
      newSocket.emit('joinRoom', parsedUser._id);
    });

    fetchTasks();

    newSocket.on('taskCreated', (task) => {
      addTask(task);
    });

    newSocket.on('taskUpdated', (updatedTask) => {
      updateTask(updatedTask);
    });

    newSocket.on('pointsUpdated', (data) => {
      if (data.userId === parsedUser._id) {
        updateUserPoints(data.points);
        // Toast is triggered only for the child completing it usually, 
        // but we can just show it if we receive it.
      }
    });

    return () => {
      newSocket.close();
    };
  }, [router]);

  const fetchTasks = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/tasks', { withCredentials: true });
      setTasks(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const updateTaskStatus = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'completed' ? 'pending' : 'completed';
    try {
      await axios.patch(`http://localhost:5000/api/tasks/${id}/status`, { status: newStatus }, { withCredentials: true });
      if (newStatus === 'completed' && user?.role === 'child') {
        toast.success("Awesome job! +10 Points! 🌟");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to update task.");
    }
  };

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/tasks', newTask, { withCredentials: true });
      setIsAddModalOpen(false);
      setNewTask({ title: '', type: 'homework', time: '' });
      toast.success("Task created successfully!");
    } catch (error) {
      toast.error("Failed to create task");
    }
  };

  const handleLogout = async () => {
    try {
      await axios.post('http://localhost:5000/api/auth/logout', {}, { withCredentials: true });
      localStorage.removeItem('user');
      setUser(null);
      router.push('/');
    } catch (error) {
      console.error(error);
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen font-sans pb-20 relative z-10">
      {/* Header */}
      <header className="glass sticky top-0 z-40 border-b border-white/20">
        <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-300">
              {user.name.charAt(0)}
            </div>
            <div>
              <h2 className="font-bold text-slate-800 text-lg leading-tight">{user.name}</h2>
              <p className="text-xs font-bold text-indigo-600 uppercase tracking-wider">{user.role} • {user.points || 0} PTS</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={handleLogout}>Log Out</Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        
        {/* Child Dashboard View */}
        {user.role === 'child' && (
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-8">
              <div className="mb-6">
                <h1 className="text-4xl font-extrabold text-slate-800 mb-2">My Day 🌟</h1>
                <p className="text-lg text-slate-600 font-medium">Let's earn some points!</p>
              </div>

              <div className="grid gap-4">
                <AnimatePresence>
                  {tasks.map(task => (
                    <motion.div
                      key={task._id}
                      layout
                      initial={{ opacity: 0, scale: 0.9, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      whileHover={{ scale: 1.01 }}
                      className={`glass rounded-3xl p-6 transition-all flex items-center justify-between cursor-pointer ${
                        task.status === 'completed' 
                          ? 'border-emerald-300 bg-emerald-50/40 opacity-70' 
                          : 'hover:shadow-xl hover:shadow-indigo-100/50'
                      }`}
                      onClick={() => updateTaskStatus(task._id, task.status)}
                    >
                      <div className="flex items-center gap-5">
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-sm ${
                          task.type === 'homework' ? 'bg-amber-100 text-amber-600' :
                          task.type === 'class' ? 'bg-blue-100 text-blue-600' :
                          'bg-purple-100 text-purple-600'
                        }`}>
                          {task.type === 'homework' ? '📚' : task.type === 'class' ? '🏫' : '🎨'}
                        </div>
                        <div>
                          <h3 className={`text-xl font-bold ${task.status === 'completed' ? 'text-emerald-700 line-through' : 'text-slate-800'}`}>
                            {task.title}
                          </h3>
                          <div className="flex items-center gap-2 text-sm font-semibold mt-1">
                            <span className={`px-2 py-0.5 rounded-md ${
                               task.type === 'homework' ? 'bg-amber-100 text-amber-700' :
                               task.type === 'class' ? 'bg-blue-100 text-blue-700' :
                               'bg-purple-100 text-purple-700'
                            }`}>
                              {task.type.toUpperCase()}
                            </span>
                            <span className="flex items-center text-slate-500">
                              <Clock size={14} className="mr-1" /> {task.time}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <motion.div 
                        whileTap={{ scale: 0.8 }}
                        className={`w-12 h-12 rounded-full flex items-center justify-center border-4 ${
                          task.status === 'completed' 
                            ? 'bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-300' 
                            : 'bg-white/50 border-slate-300 text-transparent'
                        }`}
                      >
                        <CheckCircle2 size={28} />
                      </motion.div>
                    </motion.div>
                  ))}
                  {tasks.length === 0 && (
                     <div className="text-center py-12 text-slate-500 font-medium">No tasks assigned for today! 🎉</div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* 3D Mascot Section */}
            <div className="lg:col-span-4 h-[400px] lg:h-auto sticky top-28 hidden md:block">
               <Card tilt={false} className="h-full flex flex-col items-center justify-center bg-gradient-to-b from-indigo-50/50 to-purple-50/50">
                  <h3 className="text-xl font-bold text-slate-800 mb-2">Your Buddy</h3>
                  <p className="text-sm text-slate-500 font-medium text-center mb-4">Complete tasks to level up your buddy!</p>
                  <div className="flex-1 w-full relative min-h-[300px]">
                     <Mascot points={user.points || 0} />
                  </div>
                  <div className="mt-4 bg-white/60 px-6 py-3 rounded-full font-bold text-indigo-700 shadow-sm border border-white">
                     Level {Math.floor((user.points || 0) / 50) + 1}
                  </div>
               </Card>
            </div>
          </div>
        )}

        {/* Parent / Teacher Dashboard View */}
        {(user.role === 'parent' || user.role === 'teacher') && (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight">Overview Dashboard</h1>
                <p className="text-slate-600 mt-1 font-medium">Monitor and manage daily routines</p>
              </div>
              <Button onClick={() => setIsAddModalOpen(true)} className="rounded-full shadow-xl shadow-indigo-200">
                <Plus className="w-5 h-5 mr-2" /> Add Task
              </Button>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-600 shadow-inner">
                    <BookOpen size={28} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">Total Tasks</p>
                    <p className="text-3xl font-extrabold text-slate-800">{tasks.length}</p>
                  </div>
                </div>
              </Card>
              <Card>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-600 shadow-inner">
                    <CheckCircle2 size={28} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">Completed</p>
                    <p className="text-3xl font-extrabold text-slate-800">{tasks.filter(t => t.status === 'completed').length}</p>
                  </div>
                </div>
              </Card>
              <Card>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-600 shadow-inner">
                    <Clock size={28} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">Pending</p>
                    <p className="text-3xl font-extrabold text-slate-800">{tasks.filter(t => t.status === 'pending').length}</p>
                  </div>
                </div>
              </Card>
            </div>

            <Card className="p-0 overflow-hidden bg-white/80" tilt={false}>
              <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                <h3 className="text-xl font-bold text-slate-800">Recent Activity</h3>
              </div>
              <div className="divide-y divide-slate-100">
                {tasks.map(task => (
                  <div key={task._id} className="p-5 flex items-center justify-between hover:bg-white transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={`w-3 h-3 rounded-full shadow-sm ${task.status === 'completed' ? 'bg-emerald-500 shadow-emerald-300' : 'bg-amber-500 shadow-amber-300'}`} />
                      <div>
                        <p className="font-bold text-slate-800 text-lg">{task.title}</p>
                        <p className="text-sm text-slate-500 font-medium">{task.time} • {task.type}</p>
                      </div>
                    </div>
                    <span className={`px-4 py-1.5 rounded-full text-xs font-extrabold tracking-wider ${
                      task.status === 'completed' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {task.status.toUpperCase()}
                    </span>
                  </div>
                ))}
                {tasks.length === 0 && (
                  <div className="p-12 text-center text-slate-500 font-medium text-lg">No tasks created yet. Click "Add Task" to start!</div>
                )}
              </div>
            </Card>
          </div>
        )}
      </main>

      {/* Add Task Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                <h3 className="text-xl font-bold text-slate-800">Add New Task</h3>
                <button onClick={() => setIsAddModalOpen(false)} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
                  <X size={20} className="text-slate-500" />
                </button>
              </div>
              <form onSubmit={handleAddTask} className="p-6 space-y-5">
                <Input
                  label="Task Title"
                  placeholder="e.g., Math Homework, Soccer Practice"
                  value={newTask.title}
                  onChange={e => setNewTask({...newTask, title: e.target.value})}
                  required
                />
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-slate-700 ml-1">Type</label>
                  <select 
                    className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-2xl outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 font-medium"
                    value={newTask.type}
                    onChange={e => setNewTask({...newTask, type: e.target.value})}
                  >
                    <option value="homework">Homework</option>
                    <option value="class">Class</option>
                    <option value="activity">Activity</option>
                  </select>
                </div>
                <Input
                  label="Time"
                  type="time"
                  value={newTask.time}
                  onChange={e => setNewTask({...newTask, time: e.target.value})}
                  required
                />
                <Button type="submit" className="w-full py-4 mt-4 shadow-xl shadow-indigo-200">
                  Create Task
                </Button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
