
  function addEmployee() {
    const employee = {
        id:empId.value,
        name:empName.value,
        address:empAddress.value,
        designation:empDesignation.value,
        experience:empExperience.value,
        salary:empSalary.value,

    }

    if(employee.id=="" ||employee.name=="" ||employee.address=="" ||employee.designation=="" ||employee.experience=="" ||employee.salary=="") {
      alert('Please fill all fields');
      return;
    }
else{
    if(employee.id in localStorage){
    alert("Employee already existed");

    }
    else{
        localStorage.setItem(employee.id,JSON.stringify(employee))
        alert("employee added successfully!")
    }
}
  }

function searchEmployee(){
    let searchKey = emp.value
    console.log(searchKey);
    if(searchKey in localStorage){
        let empDetails = JSON.parse(localStorage.getItem(searchKey))
        console.log(empDetails);
        result.innerHTML = `<div class="card" style="width: 18rem;">
  <div class="card-header">
    Featured
  </div>
  <ul class="list-group list-group-flush">
    <li class="list-group-item">ID: ${empDetails.id}</li>
    <li class="list-group-item">NAME: ${empName}</li>
    <li class="list-group-item">ADDRESS: ${empAddress}</li>
        <li class="list-group-item">DESIGNATION: ${empDesignation}</li>
    <li class="list-group-item">EXPERIENCE: ${empExperience}</li>
    <li class="list-group-item">SALARY: ${empSalary}</li>

  </ul>
</div>`
    }
    else{
        alert("not found")
    }
}

