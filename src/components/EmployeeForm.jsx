
import { useState } from "react";

function EmployeeForm() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        age: ""
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Name is required";
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Enter a valid email";
        }

        if (!formData.age || Number(formData.age) < 18) {
            newErrors.age = "Age must be at least 18";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        console.log("Employee Details:", formData);
        alert("Form validation successful!");
    };

    return (
        <div>
            <h2>Employee Registration</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name</label>
                    <input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                    />
                    <p>{errors.name}</p>
                </div>

                <div>
                    <label>Email</label>
                    <input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                    />
                    <p>{errors.email}</p>
                </div>

                <div>
                    <label>Age</label>
                    <input
                        name="age"
                        type="number"
                        value={formData.age}
                        onChange={handleChange}
                    />
                    <p>{errors.age}</p>
                </div>

                <button type="submit">Register Employee</button>
            </form>
        </div>
    );
}

export default EmployeeForm;
