function RoleForm({ role, setRole, generateQuestion }) {
  return (
    <div>
      <h2>AI Interview Coach</h2>

      <input
        type="text"
        placeholder="Enter Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />

      <button onClick={generateQuestion}>
        Start Interview
      </button>
    </div>
  );
}

export default RoleForm;
