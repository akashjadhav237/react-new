
import { useEffect, useState } from "react";

import EmployeeFormNew from "../components/EmployeeFormNew";
import EmployeeList from "../components/EmployeeList";
import SearchBar from "../components/SearchBar";
import { getEmployees } from "../services/employeeService";
import { deleteEmployee } from "../services/employeeService";

function EmployeePage() {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(null);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch all employees
  const loadEmployees = async () => {
    try {
      setError("");
      const data = await getEmployees();
      setEmployees(data);
    } catch (err) {
      setError("Unable to load employees.");
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  // Called when Edit button is clicked
  const handleEdit = (id) => {
    console.log("Selected Employee ID:", id);
    setSelectedEmployeeId(id);
  };

  // Called after adding or updating
  const handleSaved = async () => {
    setSelectedEmployeeId(null);
    await loadEmployees();
  };

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this employee?"
        );

        if (!confirmed) return;

        try {
            await deleteEmployee(id);
            await loadEmployees();

            if (selectedEmployeeId === id) {
            setSelectedEmployeeId(null);
            }
        } catch (err) {
            console.error("Delete failed:", err);
            setError("Unable to delete employee.");
        }
    };

        const filteredEmployees = employees.filter((employee) =>
        employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.email.toLowerCase().includes(searchTerm.toLowerCase())
      );

  return (
    <div>
      <h1>Employee Management</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <EmployeeFormNew
        employeeId={selectedEmployeeId}
        onSaved={handleSaved}
      />

      {selectedEmployeeId !== null && (
        <button onClick={() => setSelectedEmployeeId(null)}>
          Cancel Edit
        </button>
      )}

      <hr />

      <SearchBar
        searchTerm={searchTerm}
        onSearch={setSearchTerm}
      />

      <EmployeeList
        employees={filteredEmployees}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default EmployeePage;
