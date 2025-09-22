import React, { useState } from 'react';
import ProjectForm from './components/projectForm';
import ProjectList from './components/projectList';

function App() {
  const [refreshFlag, setRefreshFlag] = useState(false);

  return (
    <div>
      <h1>Blue Carbon Registry</h1>
      <ProjectForm refresh={() => setRefreshFlag(!refreshFlag)} />
      <ProjectList key={refreshFlag} />
    </div>
  );
}

export default App;
