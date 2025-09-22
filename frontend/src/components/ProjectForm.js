import React, { useState } from 'react';
import { addProject } from '../api';

export default function ProjectForm({ refresh }) {
  const [form, setForm] = useState({ projectId: '', name: '', location: '', owner: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addProject(form);
    refresh();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Project ID" onChange={(e) => setForm({ ...form, projectId: e.target.value })} />
      <input placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Location" onChange={(e) => setForm({ ...form, location: e.target.value })} />
      <input placeholder="Owner" onChange={(e) => setForm({ ...form, owner: e.target.value })} />
      <button type="submit">Add Project</button>
    </form>
  );
}
