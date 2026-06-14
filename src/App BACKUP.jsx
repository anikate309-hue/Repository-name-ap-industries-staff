import { useState, useEffect } from "react";
import { supabase } from "./supabase";

function App() {
  const [employees, setEmployees] = useState(() => {
    const saved = localStorage.getItem("employees");
    return saved ? JSON.parse(saved) : [];
  });

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [designation, setDesignation] = useState("");
  const [salary, setSalary] = useState("");
  const fetchEmployees = async () => {
  const { data, error } = await supabase
    .from("employees")
    .select("*")
    .order("id", { ascending: false });

  if (!error && data) {
    const formatted = data.map((emp) => ({
      id: emp.id,
      name: emp.name,
      mobile: emp.mobile,
      designation: emp.designation,
      salary: emp.salary,
      status: emp.status || "Absent",
      punchIn: emp.punch_in || "",
      punchOut: emp.punch_out || "",
    }));

    setEmployees(formatted);
  }
};

  useEffect(() => {
    localStorage.setItem(
      "employees",
      JSON.stringify(employees)
    );
  }, [employees]);
  useEffect(() => {
  fetchEmployees();
}, []);

 const testSupabase = async () => {
  const { data, error } = await supabase
    .from("employees")
    .select("*");

  console.log("DATA:", data);
  console.log("ERROR:", error);
};

const addEmployee = async () => {
  if (!name || !salary) return;

  const { error } = await supabase
    .from("employees")
    .insert([
      {
        name,
        mobile,
        designation,
        salary: Number(salary),
        status: "Absent",
        punch_in: "",
        punch_out: "",
      },
    ]);

  if (error) {
    console.log(error);
    alert("Database Error");
    return;
  }

  setName("");
  setMobile("");
  setDesignation("");
  setSalary("");

  await fetchEmployees();

  alert("Employee Added");
};

const deleteEmployee = async (id) => {
  const { error } = await supabase
    .from("employees")
    .delete()
    .eq("id", id);

  if (error) {
    console.log(error);
    alert("Delete Failed");
    return;
  }

  await fetchEmployees();
};

const punchInEmployee = async (id) => {
  const time = new Date().toLocaleString();

  const { error } = await supabase
    .from("employees")
    .update({
      status: "Present",
      punch_in: time,
    })
    .eq("id", id);

  if (error) {
    console.log(error);
    return;
  }

  await fetchEmployees();
};

const punchOutEmployee = async (id) => {
  const time = new Date().toLocaleString();

  const { error } = await supabase
    .from("employees")
    .update({
      punch_out: time,
    })
    .eq("id", id);

  if (error) {
    console.log(error);
    return;
  }

  await fetchEmployees();
};


  return (
    <div
      style={{
        padding: "30px",
        fontFamily: "Arial",
        maxWidth: "900px",
        margin: "0 auto",
      }}
    >
      <h1>A.P Industries Staff Portal</h1>

      <div
        style={{
          display: "flex",
          gap: "15px",
          marginTop: "20px",
          marginBottom: "20px",
        }}
      >
        <div
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            borderRadius: "10px",
            minWidth: "180px",
          }}
        >
          <h3>Total Employees</h3>
          <p>{employees.length}</p>
        </div>

        <div
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            borderRadius: "10px",
            minWidth: "180px",
          }}
        >
          <h3>Present Today</h3>
          <p>
            {
              employees.filter(
                (e) => e.status === "Present"
              ).length
            }
          </p>
        </div>

        <div
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            borderRadius: "10px",
            minWidth: "180px",
          }}
        >
          <h3>Absent Today</h3>
          <p>
            {
              employees.filter(
                (e) => e.status === "Absent"
              ).length
            }
          </p>
        </div>
      </div>

      <hr />

      <h2>Add Employee</h2>

      <div style={{ marginBottom: "10px" }}>
        <input
          type="text"
          placeholder="Employee Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />
      </div>

      <div style={{ marginBottom: "10px" }}>
        <input
          type="text"
          placeholder="Mobile Number"
          value={mobile}
          onChange={(e) =>
            setMobile(e.target.value)
          }
        />
      </div>

      <div style={{ marginBottom: "10px" }}>
        <input
          type="text"
          placeholder="Designation"
          value={designation}
          onChange={(e) =>
            setDesignation(e.target.value)
          }
        />
      </div>

      <div style={{ marginBottom: "10px" }}>
        <input
          type="number"
          placeholder="Salary"
          value={salary}
          onChange={(e) =>
            setSalary(e.target.value)
          }
        />
      </div>

      <button onClick={addEmployee}>
        Add Employee
      </button>

      <button
        onClick={testSupabase}
        style={{ marginLeft: "10px" }}
      >
        Test Supabase
      </button>

      <hr />

      <h2>Employee List</h2>

      {employees.length === 0 ? (
        <p>No employees added.</p>
      ) : (
        employees.map((emp) => (
          <div
            key={emp.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              marginBottom: "15px",
              borderRadius: "10px",
            }}
          >
            <h3>{emp.name}</h3>

            <p>
              <strong>Mobile:</strong>{" "}
              {emp.mobile}
            </p>

            <p>
              <strong>Designation:</strong>{" "}
              {emp.designation}
            </p>

            <p>
              <strong>Salary:</strong> ₹
              {emp.salary}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              {emp.status}
            </p>

            <p>
              <strong>Punch In:</strong>{" "}
              {emp.punchIn || "-"}
            </p>

            <p>
              <strong>Punch Out:</strong>{" "}
              {emp.punchOut || "-"}
            </p>

            <button
              onClick={() =>
                punchInEmployee(emp.id)
              }
            >
              Punch In
            </button>

            <button
              onClick={() =>
                punchOutEmployee(emp.id)
              }
              style={{ marginLeft: "10px" }}
            >
              Punch Out
            </button>

            <button
              onClick={() =>
                deleteEmployee(emp.id)
              }
              style={{ marginLeft: "10px" }}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;