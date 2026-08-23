import { useCallback, useEffect, useState } from 'react';
import { useMsal } from '@azure/msal-react';
import { apiFetch } from '../api';

const STATUS_OPTIONS = ['Pending', 'InProgress', 'Completed'];
const PRIORITY_OPTIONS = ['Low', 'Medium', 'High'];

export default function TaskManager() {
  const { instance, accounts } = useMsal();
  const account = accounts[0] || null;

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // New-task form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');

  const loadTasks = useCallback(async () => {
    if (!account) return;
    setLoading(true);
    setError('');
    try {
      const data = await apiFetch('/api/tasks', { instance, account });
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [instance, account]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const addTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setError('');
    try {
      const created = await apiFetch('/api/tasks', {
        instance,
        account,
        method: 'POST',
        body: { title: title.trim(), description: description.trim() || null, priority },
      });
      setTasks((prev) => [created, ...prev]);
      setTitle('');
      setDescription('');
      setPriority('Medium');
    } catch (err) {
      setError(err.message);
    }
  };

  const updateStatus = async (id, status) => {
    setError('');
    try {
      const updated = await apiFetch(`/api/tasks/${id}`, {
        instance,
        account,
        method: 'PUT',
        body: { status },
      });
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteTask = async (id) => {
    setError('');
    try {
      await apiFetch(`/api/tasks/${id}`, { instance, account, method: 'DELETE' });
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const signOut = () => instance.logoutRedirect();

  return (
    <div className="tasks">
      <div className="toolbar">
        <div className="whoami">
          Signed in as <strong>{account?.name || account?.username || 'unknown'}</strong>
        </div>
        <button type="button" className="btn btn-ghost" onClick={signOut}>
          Sign out
        </button>
      </div>

      {error && (
        <div className="banner banner-error" role="alert">
          <strong>Error:</strong> {error}
        </div>
      )}

      <form className="card form" onSubmit={addTask}>
        <h3>New task</h3>
        <div className="form-row">
          <input
            type="text"
            className="input"
            placeholder="What needs to be done?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={200}
            required
          />
          <select
            className="input select-priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            aria-label="Priority"
          >
            {PRIORITY_OPTIONS.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
          <button type="submit" className="btn btn-primary" disabled={!title.trim()}>
            Add
          </button>
        </div>
        <input
          type="text"
          className="input input-desc"
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={1000}
        />
      </form>

      <div className="list">
        {loading && <p className="muted">Loading tasks…</p>}
        {!loading && tasks.length === 0 && (
          <p className="muted">No tasks yet — add your first one above.</p>
        )}
        {tasks.map((task) => (
          <div className={`card task ${task.status === 'Completed' ? 'task-done' : ''}`} key={task.id}>
            <div className="task-main">
              <h4 className="task-title">{task.title}</h4>
              {task.description && <p className="task-desc">{task.description}</p>}
              <p className="task-meta">
                by {task.createdBy || 'unknown'} ·{' '}
                {new Date(task.createdAt).toLocaleString()}
              </p>
            </div>
            <div className="task-actions">
              <span className={`badge badge-${task.priority.toLowerCase()}`}>{task.priority}</span>
              <select
                className="input select-status"
                value={task.status}
                onChange={(e) => updateStatus(task.id, e.target.value)}
                aria-label="Status"
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => deleteTask(task.id)}
                aria-label="Delete task"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
