import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({ name: '', description: '' });
  const [showForm, setShowForm] = useState(false);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    API.get('/projects').then(({ data }) => setProjects(data));
  }, []);

  const createProject = async (e) => {
    e.preventDefault();
    const { data } = await API.post('/projects', form);
    setProjects([...projects, data]);
    setForm({ name: '', description: '' });
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Projects</h1>
        <button onClick={() => navigate('/dashboard')} className="bg-white text-blue-600 px-3 py-1 rounded">Dashboard</button>
      </nav>

      <div className="p-6">
        {user?.role === 'admin' && (
          <button onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg mb-6">
            + New Project
          </button>
        )}

        {showForm && (
          <form onSubmit={createProject} className="bg-white p-4 rounded-lg shadow mb-6 space-y-3">
            <input type="text" placeholder="Project name" className="w-full border p-2 rounded"
              value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <input type="text" placeholder="Description" className="w-full border p-2 rounded"
              value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">Create</button>
          </form>
        )}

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