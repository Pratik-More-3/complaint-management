
const cl = console.log;

// DOM Elements
const complaintForm = document.getElementById("complaintForm");
const complaintTableBody = document.getElementById("complaintTableBody");

const totalComplaints = document.getElementById("totalComplaints");
const pendingComplaints = document.getElementById("pendingComplaints");
const resolvedComplaints = document.getElementById("resolvedComplaints");

const customerName = document.getElementById("customerName");
const subject = document.getElementById("subject");
const description = document.getElementById("description");
const priority = document.getElementById("priority");
const status = document.getElementById("status");

// Array
let complaintArr = JSON.parse(localStorage.getItem("complaintArr")) || [];


// SUMMARY
function updateSummary() {

    totalComplaints.innerHTML = complaintArr.length;

    pendingComplaints.innerHTML = complaintArr.filter(
        complaint => complaint.status === "Pending"
    ).length;

    resolvedComplaints.innerHTML = complaintArr.filter(
        complaint => complaint.status === "Resolved"
    ).length;
}


// READ
function readComplaint() {

    let result = "";

    complaintArr.forEach((complaint, index) => {

        result += `
            <tr>
                <td>${index + 1}</td>
                <td>${complaint.customerName}</td>
                <td>${complaint.subject}</td>
                <td>${complaint.description}</td>
                <td>${complaint.priority}</td>
                <td>${complaint.status}</td>
                <td>
                    <button class="btn btn-sm btn-info">
                        View
                    </button>
                </td>
            </tr>
        `;
    });

    complaintTableBody.innerHTML = result;

    updateSummary();
}

// INITIAL READ
readComplaint();
