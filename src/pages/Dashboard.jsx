import React, { useState } from "react"
import "../css/StyleSheet.css"
import axios from "axios";
import Nav from "../components/Nav";
import { Riple } from "react-loading-indicators";


const Dashboard = () => {
    const [EmployeeId, setEmpId] = useState("");
    const [EmployeeName, setEmpName] = useState("");
    const [role, setRole] = useState("");
    // const [status, setStatus] = useState("");
    const [reason, setReason] = useState("");
    const [PermissionRequired, setPermissionRequired] = useState("");
    const [loading, setLoading] = useState(false);


    const submitRequest = async () => {
        if (EmployeeId === "" || EmployeeName === "" || role === "" || PermissionRequired === "") {
            alert("Please fill all");
            return;
        }

        try {
            setLoading(true);
            var body = {
                employeeId: EmployeeId,
                employeeName: EmployeeName,
                role: role,
                permissionRequired: PermissionRequired,
                reason: reason,
            }
            const res = await axios.post("http://localhost:5000/api/approval/submitreq", body);
            console.log(res.data);
            alert("Request sent successfully!");

        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }

    }
    return (
        <div className="container">
            <Nav />
            {loading ?
                <div className="loading-screen">
                    <Riple color="#1663FF" size="medium" text="" textColor="" />
                </div> : undefined
            }
            <div className="header-cont"><h2>Approval Request Form</h2></div>
            <div className="card">
                <div className="card-header">
                    User Information
                </div>
                <div className="card-cont">
                    <div className="card-sub-cont">
                        <div className="card-label">Operator Name</div>
                        <input type="text" className="card-input" name="opname" placeholder="Enter your name" onChange={(e) => {
                            setEmpName(e.target.value);
                        }} />
                        <div className="card-label">Role / Designation</div>
                        <input type="text" className="card-input" name="role" placeholder="enter your role" onChange={(e) => {
                            setRole(e.target.value);
                        }} />
                    </div>
                    <div className="card-sub-cont">
                        <div className="card-label">Employee ID</div>
                        <input type="text" className="card-input" name="id" placeholder="Enter your employee ID" onChange={(e) => {
                            setEmpId(e.target.value);
                        }} />
                        <div className="card-label">Department</div>
                        <input type="text" className="card-input" name="department" placeholder="enter your department" onChange={(e) => {
                            setEmpName(e.target.value);
                        }} />
                    </div>
                </div>
            </div>
            <div className="card">
                <div className="card-header" style={{
                    marginBottom: "10px"
                }}>
                    Permision details
                </div>
                <div className="card-label card-per-label">Permission Type</div>
                <input type="text" className="card-per-input" name="permissiontype" placeholder="Enter Permision type" onChange={(e) => {
                    setPermissionRequired(e.target.value);
                }} />
                <div className="card-label card-per-label">Reason</div>
                <textarea className="card-per-input" rows="3" name="reason" placeholder="enter your reason for permission" onChange={(e) => {
                    setReason(e.target.value);
                }} />
            </div>
            <input type="button" value="Submit for Approval" className="input-btn" onClick={() => submitRequest()} />
        </div>
    )
}

export default Dashboard;