import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../api';

export default function ProjectDetail() {
  const { id } = useParams();
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', priority: 'medium', dueDate: '', assignedTo: '' });
  const [showForm, setShowForm] = useState(false);
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    API.get(`/tasks/${id}`).then(({ data }) => setTasks(data));
  }, [id]);

  const createTask = async (e) => {
    e.preventDefault();
    const { data } = await API.post('/tasks', { ...form, projectId: id });
    setTasks([...tasks, data]);
    setForm({ title: '', description: '', priority: 'medium', dueDate: '', assignedTo: '' });
    setShowForm(false);
  };

  const updateStatus = async (taskId, status) => {
    const { data } = await API.put(`/tasks/${taskId}`, { status });
    setTasks(tasks.map(t => t._id === taskId ? data : t));
  };

  const deleteTask = async (taskId) => {
    await API.delete(`/tasks/${taskId}`);
    setTasks(tasks.filter(t => t._id !== taskId));
  };

  const statusColor = { todo: 'bg-yellow-100', inprogress: 'bg-blue-100', done: 'bg-green-100' };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Project Tasks</h2>
        <button onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg">
          + Add Task
        </button>
      </div>

      {showForm && (
        <form onSubmit={createTask} className="bg-white p-4 rounded-lg shadow mb-6 space-y-3">
          <input type="text" placeholder="Task title" className="w-full border p-2 rounded"
            value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <input type="text" placeholder="Description" className="w-full border p-2 rounded"
            value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <select className="w-full border p-2 rounded"
            value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <input type="date" className="w-full border p-2 rounded"
            value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
          <input type="text" placeholder="Assigned To (user id)" className="w-full border p-2 rounded"
            value={form.assignedTo} onChange={(e) => setForm({ ...form, assignedTo: e.target.value })} />
          <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">Create Task</button>
        </form>
      )}

      <div className="space-y-4">
        {tasks.map((task) => (
          <div key={task._id} className={`p-4 rounded-lg shadow ${statusColor[task.status]}`}>
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-bold">{task.title}</h4>
                <p className="text-sm text-gray-600">{task.description}</p>
                <p className="text-xs text-gray-500 mt-1">Priority: {task.priority}</p>
                {task.dueDate && <p className="text-xs text-gray-500">Due: {new Date(task.dueDate).toLocaleDateString()}</p>}
                {task.assignedTo && <p className="text-xs text-gray-500">Assigned: {task.assignedTo.name}</p>}
              </div>
              <div className="flex flex-col gap-2 items-end">
                <select className="border p-1 rounded text-sm"
                  value={task.status}
                  onChange={(e) => updateStatus(task._id, e.target.value)}>
                  <option value="todo">Todo</option>
                  <option value="inprogress">In Progress</option>
                  <option value="done">Done</option>
                </select>
                {user?.role === 'admin' && (
                  <button onClick={() => deleteTask(task._id)}
                    className="text-red-500 text-sm">Delete</button>
                )}
              </div>
            </div>
          </div>
        ))}
        {tasks.length === 0 && <p className="text-gray-500">No tasks yet. Add one!</p>}
      </div>
    </div>
  );
}