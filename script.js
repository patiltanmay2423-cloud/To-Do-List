let Task = [];
        function addTask(){
            let taskname = document.getElementById("name").value;
            let taskdate = document.getElementById("date").value;
            let takpriority = document.querySelector('input[name="priority"]:checked').value;
            let taskstatus = document.getElementById("status").value;

            let task = {
                "Name":taskname,
                "Date":taskdate,
                "priority":takpriority,
                "status":taskstatus
            }

            Task.push(task);

            clearForm();

            displayTask();
        }
        
        
        function displayTask(){
            let result = "";
            for(let i=0; i<Task.length;i++){
                let tk=Task[i];
                result += `<div class="task">
                <h3>${tk.Name}</h3>

                <p>Due Date: ${tk.Date || "Not specified"}</p>

                <p>Priority: ${tk.priority}</p>

                <p class="${tk.status === "completed" ? "completed" : ""}">
                    Status: ${tk.status}
                </p>

                <button onclick="markComplete(${i})">
                    Update Status
                </button>

                <button onclick="editTask(${i})">
                    Edit
                </button>

                <button onclick="deleteTask(${i})">
                    Delete
                </button>
                </div>`
            }

            document.getElementById("displayresult").innerHTML=result;

            }
        function clearForm(){
            document.getElementById("taskForm").reset();
        }

        function markComplete(i){
            if(Task[i].status === "pending"){
                Task[i].status = "completed";
            } else {
                Task[i].status = "pending";
            }
            displayTask();
        }
        function deleteTask(i) {

        Task.splice(i, 1);

        displayTask();
        }
          
        function editTask(i) {
             let newName = prompt("Enter updated task name:", Task[i].Name);

    if (newName !== null && newName.trim() !== "") {

        Task[i].Name = newName;

        displayTask();
    }
}
        