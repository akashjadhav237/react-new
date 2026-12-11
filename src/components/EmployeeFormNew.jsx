
import { useEffect, useState } from "react";
import {
  addEmployee,
  getEmployeeById,
  updateEmployee
} from "../services/employeeService";

function EmployeeForm({ employeeId, onSaved }) {
    console.log("EmployeeForm received ID:", employeeId);
  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    age: ""
  });

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});

  // Load employee when editing
  useEffect(() => {
    const loadEmployee = async () => {
      if (!employeeId) {
        setEmployee({ name: "", email: "", age: "" });
        setError("");
        return;
      }

      try {
        setLoading(true);
        setError("");

        console.log("Fetching employee:", employeeId);

        const data = await getEmployeeById(employeeId);

        setEmployee({
          name: data.name,
          email: data.email,
          age: data.age
        });
      } catch (err) {
        setError("Unable to load employee.");
      } finally {
        setLoading(false);
      }
    };

    loadEmployee();
  }, [employeeId]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setEmployee((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    const isValid = validateForm();

    if (!isValid) {
        return;
    }

    try {
      setSaving(true);
      setError("");

      const employeeData = {
        ...employee,
        name: employee.name.trim(),
        email: employee.email.trim(),
        age: Number(employee.age)
        };

      if (employeeId) {
        // Update existing employee
        await updateEmployee(employeeId, employeeData);
      } else {
        // Add new employee
        await addEmployee(employeeData);
      }

      setErrors({});
      await onSaved();

    } catch (err) {
      setError("Unable to save employee.");
    } finally {
      setSaving(false);
    }
  };

   const validateForm = () => {
    const newErrors = {};

    if (!employee.name.trim()) {
        newErrors.name = "Name is required";
    } else if (employee.name.trim().length < 3) {
        newErrors.name = "Name must be at least 3 characters";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!employee.email.trim()) {
        newErrors.email = "Email is required";
    } else if (!emailRegex.test(employee.email)) {
        newErrors.email = "Enter a valid email address";
    }

    const age = Number(employee.age);

    if (!employee.age) {
        newErrors.age = "Age is required";
    } else if (!Number.isInteger(age) || age < 18 || age > 60) {
        newErrors.age = "Age must be between 18 and 60";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
    };

  if (loading) {
    return <p>Loading employee...</p>;
  }

  return (
    <div>
      <h2>{employeeId ? "Edit Employee" : "Add Employee"}</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={employee.name}
            onChange={handleChange}
          />
          {errors.name && (
            <p style={{ color: "red" }}>{errors.name}</p>
           )}
        </div>

        <div>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={employee.email}
            onChange={handleChange}
          />
          {errors.email && (
            <p style={{ color: "red" }}>{errors.email}</p>
           )}
        </div>

        <div>
          <label>Age:</label>
          <input
            type="number"
            name="age"
            value={employee.age}
            onChange={handleChange}
          />
          {errors.age && (
            <p style={{ color: "red" }}>{errors.age}</p>
           )}
        </div>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button type="submit" disabled={saving}>
          {saving
            ? "Saving..."
            : employeeId
              ? "Update Employee"
              : "Add Employee"}
        </button>
      </form>
    </div>
  );
}

export default EmployeeForm;
