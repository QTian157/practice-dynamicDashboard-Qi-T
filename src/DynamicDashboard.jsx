function DynamicDashboard(){
    const userName = "Qi";
    const isPremiumUser = true;
    const tasks = [
        { taskName: "Learn React", completed: true },
        { taskName: "Build a Project", completed: false },
        { taskName: "Read Documentation", completed: true }
    ];
    const completedTasks = tasks.filter(task => task.completed).length;
    const incompleteTasks = tasks.length - completedTasks;
    return(
        <div>
            <p>{new Date().toLocaleDateString()}</p>
            <h1>Welcome, {userName}!</h1>
            {isPremiumUser 
            ? (<p>Thank you for being a premium member</p>)
            : (<p>Upgrade to premium to enjoy exclusive features</p>)
            }
            <ul>
                {tasks.map((task,index) => 
                <li 
                key={index}
                style={{color: task.completed ? "green" : "black"}}
                >
                    {task.completed ? "✅" : "❌"}{task.taskName}
                </li>
                )}
            </ul>
            <p>Completed Tasks: {completedTasks}</p>
            <p>Incomplete Tasks: {incompleteTasks}</p>
        </div>
    );
}

export default DynamicDashboard;