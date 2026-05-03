import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, todo: 0, inprogress: 0, done: 0, overdue: 0 });
  const [projects, setProjects] = useState([]);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    API.get('/tasks/dashboard').then(({ data }) => setStats(data));
    API.get('/projects').then(({ data }) => setProjects(data));
  }, []);

  const logout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Team Task Manager</h1>
        <div className="flex gap-4 items-center">
          <span>{user?.name} ({user?.role})</span>
          <button onClick={() => navigate('/projects')} className="bg-white text-blue-600 px-3 py-1 rounded">Projects</button>
          <button onClick={logout} className="bg-red-500 px-3 py-1 rounded">Logout</button>
        </div>
      </nav>

      <div className="p-6">
        <h2 className="text-2xl font-bold mb-6">Dashboard</h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {[
            { label: 'Total', value: stats.total, color: 'bg-blue-500' },
            { label: 'Todo', value: stats.todo, color: 'bg-yellow-500' },
            { label: 'In Progress', value: stats.inprogress, color: 'bg-purple-500' },
            { label: 'Done', value: stats.done, color: 'bg-green-500' },
            { label: 'Overdue', value: stats.overdue, color: 'bg-red-500' },
          ].map((s) => (
            <div key={s.label} className={`${s.color} text-white p-4 rounded-lg text-center`}>
              <p className="text-3xl font-bold">{s.value}</p>
              <p className="text-sm">{s.label}</p>
            </div>
          ))}
        </div>

        <h3 className="text-xl font-bold mb-4">My Projects</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {projects.map((p) => (
            <div key={p._id} onClick={() => navigate(`/projects/${p._id}`)}
              className="bg-white p-4 rounded-lg shadow cursor-pointer hover:shadow-md">
              <h4 className="font-bold text-lg">{p.name}</h4>
              <p className="text-gray-500 text-sm">{p.description}</p>
              <p className="text-xs text-gray-400 mt-2">{p.members.length} members</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}