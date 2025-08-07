// feting data from an API using Fetch API by using aync/await
async function getUser() {
    const userDiv = document.getElementById("userInfo");
    userDiv.innerHTML = "Loading the user data ... from API .... via async/await";
    
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
        if (!response.ok) {
            throw new Error("Network response was not Ok...!!!");
        }
        const user = await response.json(); // converting to json
        userDiv.innerHTML = `<h3>User Info:</h3><p><strong>Name:</strong> ${user.name}</p><p><strong>Email:</strong> ${user.email}</p>`;
    } catch (error) {
        userDiv.innerHTML = `<p style='color:red;'>Error : ${error.message}</p>`;
    }
}
// Call the function to execute it
getUser();
// Note: Make sure to call the function getUser() to execute it, as shown above.
// This code uses async/await syntax to handle asynchronous operations in a more readable way compared to promises with .then() and .catch().   