// CREATE
function createComplaint(e) {

    e.preventDefault();

    let complaintObj = {
        customerName: customerName.value,
        subject: subject.value,
        description: description.value,
        priority: priority.value,
        status: status.value
    };

    complaintArr.push(complaintObj);
    localStorage.setItem("complaintArr", JSON.stringify(complaintArr));
    complaintForm.reset();
    readComplaint();
}

// EVENT
complaintForm.addEventListener("submit", createComplaint);