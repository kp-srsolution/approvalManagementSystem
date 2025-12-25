import React, { useEffect, useState } from "react"
import "../css/StyleSheet.css"
import { useParams } from "react-router-dom";
import axios from "axios";
import Nav from "../components/Nav";
import { Riple } from "react-loading-indicators";

const ApprovalReview = () => {
    const { requestId } = useParams();
    console.log(requestId);
    const [EmployeeId, setEmpId] = useState("");
    const [EmployeeName, setEmpName] = useState("");
    const [role, setRole] = useState("");
    const [status, setStatus] = useState("");
    const [reason, setReason] = useState("");
    const [PermissionRequired, setPermissionRequired] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const retriveData = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/approval/get/${requestId}`);
                console.log(res.data);
                setEmpId(res.data.employeeId);
                setEmpName(res.data.employeeName);
                setRole(res.data.role);
                setPermissionRequired(res.data.PermissionRequired);
                setReason(res.data.reason);
                setStatus(res.data.status);
            } catch (e) {
                console.error(e);
            }
        }
        if (requestId !== "")
            retriveData();
    }, [])

    if (requestId === "") {
        return null;
    }


    const actionHandler = async (accept) => {
        var choice = "approve";
        if (accept == false) {
            choice = "reject";
        }
        try {
            const res = await axios.post(`http://localhost:5000/api/approval/${choice}/${requestId}`);
            console.log(res.data);
            if(!accept) setStatus("Rejected")
                else setStatus("Approved")
            alert("Response submitted successfully!");
        } catch (e) {
            console.error(e);
        }
    }


    return (
        <div className="container">
            <Nav />
            
            <div className="header-cont"><h2>Approval Request Review</h2></div>
            <div className="card">
                <div className="card-header">
                    User Information
                </div>
                <div className="card-cont">
                    <div className="card-sub-cont">
                        <div className="card-label">Name</div>
                        <input type="text" readOnly className="card-input review-card-input input-value" name="opname" placeholder="Enter your name" disabled value={EmployeeName} />
                        <div className="card-label">Role / Designation</div>
                        <input type="text" readOnly className="card-input review-card-input input-value" name="role" placeholder="enter your role" disabled value={role} />
                    </div>
                    <div className="card-sub-cont">
                        <div className="card-label">Employee ID</div>
                        <input type="text" readOnly className="card-input review-card-input input-value" name="id" placeholder="Enter your employee ID" value={EmployeeId} />
                        <div className="card-label">Departmnt</div>
                        <input type="text" readOnly className="card-input review-card-input input-value" name="department" placeholder="enter your department" disabled value={"Maintenance"} />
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
                <input type="text" readOnly className="card-per-input review-card-input input-value" name="permissiontype" placeholder="Enter Permision type" disabled value={PermissionRequired} />
                <div className="card-label card-per-label">Reason</div>
                <textarea rows={3} readOnly className="card-per-input review-card-input input-value" name="reason" placeholder="enter your reason for permission" disabled value={reason} />
            </div>
            <div className="card">
                <div className="card-header">
                    Action
                </div>
                { 
                        status === "Pending" ? <div className="card-cont">
                            <input type="button" onClick={() => actionHandler(true)} value="Accept" className="action-btn action-ok-btn" />
                            <input type="button" onClick={() => actionHandler(false)} value="Reject" className="action-btn action-ng-btn" />
                        </div> : status === "Approved" ?
                        <div className="card-cont">
                            <input type="button" disabled value="Accepted" style={{ width: "100%" }} className="action-btn action-ok-btn" />
                        </div> :
                        <div className="card-cont">
                            <input type="button" disabled value="Rejected" style={{ width: "100%" }} className="action-btn action-ng-btn" />
                        </div>
                }
            </div>
            {/* <input type="button" value="Submit for Approval" className="input-btn" /> */}
        </div>
    )
}

export default ApprovalReview;