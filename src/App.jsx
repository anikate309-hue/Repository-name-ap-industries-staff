import Login from "./Login";
import EmployeeLogin from "./EmployeeLogin";
import { useState, useEffect } from "react";
import { supabase } from "./supabase";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function App() {
  const loadLeaveRequests = () => {};
const [isLoggedIn, setIsLoggedIn] =
useState(
  localStorage.getItem(
    "isLoggedIn"
  ) === "true"
);

const [employeeUser, setEmployeeUser] =
  useState(null);

const [loginType, setLoginType] =
  useState(null);

const [attendanceData, setAttendanceData] =
  useState([]);

const [salaryReport, setSalaryReport] =
  useState([]);

const [salarySummary, setSalarySummary] =
  useState(null);

const [leaveReason, setLeaveReason] =
  useState("");

const [leaveDate, setLeaveDate] =
  useState("");

const [selectedMonth, setSelectedMonth] =
  useState(
    new Date().toLocaleString(
      "default",
      {
        month: "long",
        year: "numeric",
      }
    )
  );
  
  useState(
    new Date().toLocaleString(
      "default",
      {
        month: "long",
        year: "numeric",
      }
    )
  );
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



  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [designation, setDesignation] = useState("");
  const [salary, setSalary] = useState("");
  const [username, setUsername] = useState("");
const [password, setPassword] = useState("");
const [employees, setEmployees] =
  useState([]);
  
  
  const [search, setSearch] = useState("");
const btnStyle = {
  background: "#0d6efd",
  color: "white",
  border: "none",
  padding: "10px 15px",
  borderRadius: "8px",
  cursor: "pointer",
};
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
        username,
password,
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
  setUsername("");
setPassword("");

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
};

const addAdvance = async (emp) => {
  const amount = prompt("Advance Amount");

  if (!amount) return;

  const month = new Date().toLocaleString(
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

const markSalaryPaid = async (emp) => {
  const amount = prompt(
    "Salary Paid Amount"
  );

  if (!amount) return;

  const month = new Date().toLocaleString(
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
const viewAttendance = async () => {
  const { data, error } = await supabase
    .from("attendance")
    .select("*")
    .order("id", { ascending: false });

  if (error) {
    alert("Error Loading Attendance");
    return;
  }

  setAttendanceData(data);
};


 

const loadSalaryReport = async () => {
  const { data, error } =
    await supabase
      .from("salary_records")
      .select("*")
      .order("id", {
        ascending: false,
      });

  if (error) {
    alert("Error");
    return;
  }

  setSalaryReport(data);
};

const exportAttendance = async () => {
  const worksheet =
    XLSX.utils.json_to_sheet(data);

  const workbook =
    XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    "Attendance"
  );

  const excelBuffer =
    XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

  const fileData = new Blob(
    [excelBuffer],
    {
      type:
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    }
  );

  saveAs(
    fileData,
    "attendance_report.xlsx"
  );
};
if (!isLoggedIn && !employeeUser) {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "50px",
      }}
    >
      <h1>
        A.P Industries Staff Portal
      </h1>

      <button
        onClick={() =>
          setLoginType("admin")
        }
        style={{
          margin: "10px",
          padding: "10px 20px",
        }}
      >
        Admin Login
      </button>

      <button
        onClick={() =>
          setLoginType("employee")
        }
        style={{
          margin: "10px",
          padding: "10px 20px",
        }}
      >
        Employee Login
      </button>

      {loginType === "admin" && (
        <Login
          onLogin={setIsLoggedIn}
        />
      )}

      {loginType === "employee" && (
        <EmployeeLogin
          onLogin={setEmployeeUser}
        />
      )}
    </div>
  );
}
if (employeeUser) {
  return (
    <div
      style={{
        padding: "30px",
      }}
    >
      <h1>
        Welcome,
        {employeeUser.name}
      </h1>

      <p>
        Designation:
        {employeeUser.designation}
      </p>

      <p>
        Salary: ₹
        {employeeUser.salary}
      </p>
      <button
  onClick={async () => {
    const month =
      new Date().toLocaleString(
        "default",
        {
          month: "long",
          year: "numeric",
        }
      );

    const { data, error } =
      await supabase
        .from("salary_records")
        .select("*")
        .eq(
          "employee_id",
          employeeUser.id
        )
        .eq("month", month);

    if (error) {
      alert("Error Loading Salary");
      return;
    }

    const advance = data.reduce(
      (sum, row) =>
        sum +
        (row.advance_paid || 0),
      0
    );

    const paid = data.reduce(
      (sum, row) =>
        sum +
        (row.salary_paid || 0),
      0
    );

    const balance =
      employeeUser.salary -
      advance -
      paid;

    alert(
      `Monthly Salary: ₹${employeeUser.salary}
Advance Taken: ₹${advance}
Salary Paid: ₹${paid}
Balance Salary: ₹${balance}`
    );
  }}
>
  View Salary
</button>

<br />
<br />

      <button
  onClick={() =>
    punchInEmployee(employeeUser.id)
  }
>
  Punch In
</button>

<button
  onClick={() =>
    punchOutEmployee(employeeUser.id)
  }
 style={{
  marginLeft: "10px",
  background: "#fd7e14",
  color: "white",
  border: "none",
  padding: "8px 12px",
  borderRadius: "8px",
  cursor: "pointer",
}}
>
  Punch Out
</button>

<br />
<br />

<p>
  Current Status:
  <hr />

<h3>Apply Leave</h3>

<input
  type="date"
  value={leaveDate}
  onChange={(e) =>
    setLeaveDate(e.target.value)
  }
/>

<br />
<br />

<input
  type="text"
  placeholder="Reason"
  value={leaveReason}
  onChange={(e) =>
    setLeaveReason(e.target.value)
  }
/>

<br />
<br />

<button
  onClick={async () => {
    const { error } =
      await supabase
        .from("leave_requests")
        .insert([
          {
            employee_id:
              employeeUser.id,
            employee_name:
              employeeUser.name,
            leave_date:
              leaveDate,
            reason:
              leaveReason,
          },
        ]);

    if (error) {
      alert(
        "Leave Request Failed"
      );
      return;
    }

    alert(
      "Leave Request Submitted"
    );

    setLeaveDate("");
    setLeaveReason("");
  }}
>
  Submit Leave Request
</button>

<hr />
  {employeeUser.status || "Absent"}
</p>

<button
  onClick={() =>
    setEmployeeUser(null)
  }
>
  Logout
</button>
    </div>
  );
}

if (!isLoggedIn && !employeeUser) {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "50px",
      }}
    >
      <h1>
        A.P Industries Staff Portal
      </h1>

      <button
        onClick={() =>
          setLoginType("admin")
        }
      >
        Admin Login
      </button>

      <button
        onClick={() =>
          
          setLoginType("employee")
        }
      >
        Employee Login
      </button>

      {loginType === "admin" && (
        <Login
          onLogin={setIsLoggedIn}
        />
      )}

      {loginType === "employee" && (
        <EmployeeLogin
          onLogin={setEmployeeUser}
        />
      )}
    </div>
  );
}
  return (
    <div
      style={{
        padding: "30px",
        fontFamily: "Segoe UI, sans-serif",
        maxWidth: "900px",
        margin: "0 auto",
      }}
    >
      <h1
  style={{
    color: "#0d6efd",
    marginBottom: "5px",
  }}
>
  A.P Industries Staff Portal
</h1>

<h3
 style={{
  color: "#999",
  fontSize: "28px",
  fontWeight: "600",
}}
>
  A-Star Reliable Energy Solutions
</h3>
      <button
  onClick={() => {
    localStorage.removeItem(
      "isLoggedIn"
    );
    setIsLoggedIn(false);
  }}
  style={{
  background: "#dc3545",
  color: "white",
  border: "none",
  padding: "10px 15px",
  borderRadius: "8px",
}}
>
  Logout
</button>

      <div
        style={{
  background: "#dc3545",
  color: "white",
  border: "none",
  padding: "10px 16px",
  borderRadius: "8px",
  cursor: "pointer",
}}
      >
        <div
        style={{
  background: "white",
  padding: "20px",
  borderRadius: "15px",
  minWidth: "220px",
  boxShadow:
    "0 4px 15px rgba(0,0,0,0.1)",
    borderTop: "5px solid #0d6efd",
}}
        >
          <h3
  style={{
    fontSize: "24px",
    marginBottom: "10px",
    color: "#0d6efd",
    fontWeight: "bold",
    textAlign: "center",
  }}
>
  Total Employees
</h3>
         <p
  
>
{
  employees.filter(
    (e) => e.status === "Present"
  ).length
}
</p>
        </div>

        <div
         style={{
  color: "black",
  padding: "20px",
  borderRadius: "15px",
  minWidth: "220px",
  boxShadow:
    "0 4px 15px rgba(0,0,0,0.1)",
    borderTop: "5px solid #198754",
}}
        >
          <h3>Present Today</h3>
          <p
  style={{
  background: "#198754",
color: "black",
  padding: "20px",
  borderRadius: "15px",
  minWidth: "250px",
  flex: 1,
  boxShadow:
    "0 4px 12px rgba(0,0,0,0.15)",
}}
>
{
  employees.filter(
    (e) => e.status === "Present"
  ).length
}
</p>
        </div>

        <div
         style={{
  color: "black",
   background: "#b0fa0f",
  padding: "20px",
  borderRadius: "15px",
  minWidth: "250px",
  flex: 1,
  boxShadow:
    "0 4px 12px rgba(0,0,0,0.08)",
}}
        >
          <h3>Absent Today</h3>
          <p
  style={{
    fontSize: "32px",
    fontWeight: "bold",
    margin: 0,
  }}
>
{
  employees.filter(
    (e) => e.status === "Present"
  ).length
}
</p>
        </div>
      </div>

      <hr />
<div
  style={{
    background: "white",
    padding: "20px",
    borderRadius: "15px",
    boxShadow:
      "0 4px 15px rgba(0,0,0,0.08)",
    marginBottom: "20px",
  }}
></div>
      <h2>Add Employee</h2>

      <div style={{ marginBottom: "10px" }}>
        <input style={{
  padding: "12px",
  width: "300px",
  borderRadius: "8px",
  border: "1px solid #ddd",
}}
          type="text"
          placeholder="Employee Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />
      </div>

      <div style={{ marginBottom: "10px" }}>
        <input style={{
  padding: "12px",
  width: "300px",
  borderRadius: "8px",
  border: "1px solid #ddd",
}}
          type="text"
          placeholder="Mobile Number"
          value={mobile}
          onChange={(e) =>
            setMobile(e.target.value)
          }
        />
      </div>

      <div style={{ marginBottom: "10px" }}>
        <input style={{
  padding: "12px",
  width: "300px",
  borderRadius: "8px",
  border: "1px solid #ddd",
}}
          type="text"
          placeholder="Designation"
          value={designation}
          onChange={(e) =>
            setDesignation(e.target.value)
          }
        />
      </div>

      <div style={{ marginBottom: "10px" }}>
        <input style={{
  padding: "12px",
  width: "300px",
  borderRadius: "8px",
  border: "1px solid #ddd",
}}
          type="number"
          placeholder="Salary"
          value={salary}
          onChange={(e) =>
            setSalary(e.target.value)
          }
        />
      </div>
      <div style={{ marginBottom: "10px" }}>
  <input style={{
  padding: "12px",
  width: "300px",
  borderRadius: "8px",
  border: "1px solid #ddd",
}}
    type="text"
    placeholder="Username"
    value={username}
    onChange={(e) =>
      setUsername(e.target.value)
    }
  />
</div>

<div style={{ marginBottom: "10px" }}>
  <input style={{
  padding: "12px",
  width: "300px",
  borderRadius: "8px",
  border: "1px solid #ddd",
}} 
    type="password"
    placeholder="Password"
    value={password}
    onChange={(e) =>
      setPassword(e.target.value)
    }
  />
</div>

      <button onClick={addEmployee}>
        Add Employee
      </button>

      <button
        onClick={testSupabase}
        style={{
          marginLeft: "10px",
          background: "#0d6efd",
          color: "white",
          border: "none",
          padding: "8px 12px",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Test Supabase
      </button>
      
      <hr />
<hr />

<h2>Salary Dashboard</h2>
<button
  onClick={loadSalaryReport}
>
  Load Salary Records
</button>


<br />
<br />
{salaryReport.map((row) => (
  <div
    key={row.id}
    style={{
      border: "1px solid #ccc",
      padding: "10px",
      marginBottom: "10px",
    }}
  >
    <h4>{row.employee_name}</h4>

    <p>Month: {row.month}</p>

    <p>Salary: ₹{row.salary}</p>

    <p>
      Advance: ₹
      {row.advance_paid || 0}
    </p>

    <p>
      Paid: ₹
      {row.salary_paid || 0}
    </p>
  </div>
))}
<input
  type="text"
  value={selectedMonth}
  onChange={(e) =>
    setSelectedMonth(
      e.target.value
    )
  }
  placeholder="June 2026"
  style={{
    padding: "10px",
    marginBottom: "20px",
  }}
/>
{salaryReport.map((row) => (
  <div
    key={row.id}
    style={{
      border: "1px solid #ccc",
      padding: "10px",
      marginBottom: "10px",
    }}
  >
    <h4>{row.employee_name}</h4>

    <p>Month: {row.month}</p>

    <p>Salary: ₹{row.salary}</p>

    <p>
      Advance: ₹
      {row.advance_paid || 0}
    </p>

    <p>
      Paid: ₹
      {row.salary_paid || 0}
    </p>
  </div>
))}
{employees.map((emp) => (
  <div
    key={`salary-${emp.id}`}
    style={{
      border: "1px solid green",
      padding: "10px",
      marginBottom: "10px",
      borderRadius: "10px",
    }}
  >
   <h3
  style={{
    color: "#0d6efd",
    marginTop: 0,
    marginBottom: "10px",
  }}
>
  {emp.name}
</h3>

    <p>
      Monthly Salary: ₹{emp.salary}
    </p>

    <button
      onClick={() =>
        (async (emp) => {
          const { data, error } = await supabase
            .from("salary_records")
            .select("*")
            .eq("employee_id", emp.id)
            .eq("month", selectedMonth);

          if (error) {
            alert("Error");
            return;
          }

          const advance = data.reduce(
            (sum, row) => sum +
              (row.advance_paid || 0),
            0
          );

          const paid = data.reduce(
            (sum, row) => sum +
              (row.salary_paid || 0),
            0
          );

          const balance = emp.salary -
            advance -
            paid;

          alert(
            `Salary: ₹${emp.salary}
Advance: ₹${advance}
Paid: ₹${paid}
Balance: ₹${balance}`
          );
        })(emp)
      }
    >
      View Salary Summary
    </button>
  </div>
))}<button
  onClick={viewAttendance}
  style={{
    marginBottom: "20px",
  }}
>
  Load Attendance History
</button>
      <h2>Employee List</h2>
     

  <button
  onClick={exportAttendance}
  style={{
    marginLeft: "10px",
  }}
>
  Export Attendance Excel

</button>
{attendanceData.map((row) => (
  <div
    key={row.id}
    style={{
      border: "1px solid #ccc",
      padding: "10px",
      marginBottom: "10px",
    }}
  >
    <h4>{row.employee_name}</h4>

    <p>Date: {row.date}</p>

    <p>Status: {row.status}</p>

    <p>
      Hours: {row.hours_worked || 0}
    </p>
  </div>
))}
      <input
  type="text"
  placeholder="Search Employee..."
  value={search}
  onChange={(e) =>
    setSearch(e.target.value)
  }
 style={{
  padding: "12px",
  width: "500px",
maxWidth: "100%",
  marginBottom: "20px",
  borderRadius: "10px",
  border: "1px solid #ddd",
  fontSize: "16px",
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
  background: "white",
  padding: "20px",
  marginBottom: "15px",
  borderRadius: "15px",
  boxShadow:
    "0 4px 15px rgba(0,0,0,0.08)",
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

           <p
  style={{
  background: "white",
  padding: "20px",
  marginBottom: "15px",
  borderRadius: "15px",
  boxShadow:
    "0 4px 15px rgba(0,0,0,0.08)",
  borderLeft: "5px solid #0d6efd",
}}
>
  Salary: ₹{emp.salary}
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
  style={{
    background: "#198754",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "8px",
    cursor: "pointer",
  }}
>
  Punch In
</button> 
<button
  onClick={() =>
    editEmployee(emp)
  }
  style={{
  marginLeft: "10px",
  background: "#0d6efd",
  color: "white",
  border: "none",
  padding: "8px 12px",
  borderRadius: "8px",
  cursor: "pointer",
}}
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
             style={{
  marginLeft: "10px",
  background: "#dc3545",
  color: "white",
  border: "none",
  padding: "8px 12px",
  borderRadius: "8px",
  cursor: "pointer",
}}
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