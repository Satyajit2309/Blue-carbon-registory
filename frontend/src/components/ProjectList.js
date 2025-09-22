import React, { useEffect, useState } from 'react';
import { getProjects } from '../api';

export default function ProjectList() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    getProjects().then((res) => setProjects(res.data));
  }, []);

  return (
    <div>
      <h2>Projects</h2>
      <ul>
        {projects.map((p) => (
          <li key={p.projectId}>
            {p.name} ({p.location}) → Credits: {p.creditsIssued}
          </li>
        ))}
      </ul>
    </div>
  );
}
