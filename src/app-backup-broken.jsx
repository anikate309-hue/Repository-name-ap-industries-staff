import Login from "./Login";
import { useState, useEffect } from "react";
import { supabase } from "./supabase";

function App() {
  const [isLoggedIn, setIsLoggedIn] =
  useState(
    localStorage.getItem(
      "isLoggedIn"
    ) === "true"
  );
const [employees, setEmployees] = useState(() => {
  const saved = localStorage.getItem("employees");
  return saved ? JSON.parse(saved) : [];
});

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [designation, setDesignation] = useState("");
  const [salary, setSalary] = useState("");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] =
  useState(null);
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
const editEmployee = async (emp) => {
  const newName = prompt(
    "Employee Name",
    emp.name
  );

  const newMobile = prompt(
    "Mobile Number",
    emp.mobile
  );

  const newDesignation = prompt(
    "Designation",
    emp.designation
  );

  const newSalary = prompt(
    "Salary",
    emp.salary
  );

  if (!newName) return;

  const { error } = await supabase
    .from("employees")
    .update({
      name: newName,
      mobile: newMobile,
      designation: newDesignation,
      salary: Number(newSalary),
    })
    .eq("id", emp.id);

  if (error) {
    alert("Update Failed");
    return;
  }

  await fetchEmployees();

  alert("Employee Updated");
};
<button
  onClick={() =>
    editEmployee(emp)
  }
  style={{ marginLeft: "10px" }}
>
  Edit
  <button
  onClick={() =>
    addAdvance(emp)
  }
  style={{ marginLeft: "10px" }}
>
  Advance
  <button
  onClick={() =>
    markSalaryPaid(emp)
  }
  style={{ marginLeft: "10px" }}
>
  Salary Paid
</button>
</button>
</button>

  alert("Button Clicked");

  // baaki codeconst addAdvance = async (emp) => {
  const markSalaryPaid = async (emp) => {
  const amount = prompt(
    "Salary Paid Amount"
  );
  const markSalaryPaid = async (emp) => {
  const amount = prompt(
    "Salary Paid Amount"
  );

  if (!amount) return;

  const month =
    new Date().toLocaleString(
      "default",
      {
        month: "long",
        year: "numeric",
      }
    );

  const { error } = await supabase
    .from("sconst markSalaryPaid = async (emp) => {alary_records")
    .insert([
      {
        employee_id: emp.id,
        employee_name: emp.name,
        month,
        salary: emp.salary,
        salary_paid: Number(amount),
      },
    ]);

  if (error) {
    console.log(error);
    alert("Save Failed");
    return;
  }

  alert("Salary Payment Saved");
};

  if (!amount) return;

  const month =
    new Date().toLocaleString(
      "default",
      { month: "long", year: "numeric" }
    );

  const { error } = await supabase
    .from("salary_records")
    .insert([
      {
        employee_id: emp.id,
        employee_name: emp.name,
        month,
        salary: emp.salary,
        salary_paid: Number(amount),
      },
    ]);

  if (error) {
    console.log(error);
    alert("Save Failed");
    return;
  }

  alert("Salary Payment Saved");
};
  const amount = prompt(
    "Advance Amount"
  );

  if (!amount) return;

  const month =
    new Date().toLocaleString(
      "default",
      { month: "long", year: "numeric" }
    );

  const { error } = await supabase
    .from("salary_records")
    .insert([
      {
        employee_id: emp.id,
        employee_name: emp.name,
        month,
        salary: emp.salary,
        advance_paid: Number(amount),
      },
    ]);

  if (error) {
    console.log(error);
    alert("Advance Save Failed");
    return;
  }

  alert("Advance Saved");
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
const employee = employees.find(
  (e) => e.id === id
);

await supabase
  .from("attendance")
  .insert([
    {
      employee_id: id,
      employee_name: employee.name,
      date: new Date().toLocaleDateString(),
      punch_in: time,
      status: "Present",
    },
  ]);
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

  const employee = employees.find(
    (e) => e.id === id
  );

  const today = new Date().toLocaleDateString();

  const { data } = await supabase
    .from("attendance")
    .select("*")
    .eq("employee_id", id)
    .eq("date", today)
    .order("id", { ascending: false })
    .limit(1);

  if (data && data.length > 0) {
    const record = data[0];

    const punchInTime = new Date(
      record.punch_in
    );

    const punchOutTime = new Date(time);

    const diffHours =
      (
        (punchOutTime - punchInTime) /
        (1000 * 60 * 60)
      ).toFixed(2);

    await supabase
      .from("attendance")
      .update({
        punch_out: time,
        hours_worked: diffHours,
      })
      .eq("id", record.id);
  }

  await fetchEmployees();
};
if (!isLoggedIn) {
  return (
    <Login
      onLogin={setIsLoggedIn}
    />
  );
}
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
      <button
  onClick={() => {
    localStorage.removeItem(
      "isLoggedIn"
    );
    setIsLoggedIn(false);
  }}
>
  Logout
</button>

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
      <input
  type="text"
  placeholder="Search Employee..."
  value={search}
  onChange={(e) =>
    setSearch(e.target.value)
  }
  style={{
    padding: "10px",
    width: "300px",
    marginBottom: "20px",
  }}
/>

      {employees.length === 0 ? (
        <p>No employees added.</p>
      ) : (
        employees
  .filter((emp) =>
    emp.name
      .toLowerCase()
      .includes(
        search.toLowerCase()
      )
  )
  .map((emp) => (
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
    editEmployee(emp)
  }
  style={{ marginLeft: "10px" }}
>
  Edit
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
    addAdvance(emp)
  }
  style={{ marginLeft: "10px" }}
>
  Advance
</button>

<button
  onClick={() =>
    markSalaryPaid(emp)
  }
  style={{ marginLeft: "10px" }}
>
  Salary Paid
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