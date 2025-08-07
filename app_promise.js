function getUser() {
    const userDiv = document.getElementById("userInfo");
    userDiv.innerHTML = "Loading the user data ... from API .... via promises";
    // use fetch with .then() and .catch()
// NOTE: fetch does not support local file paths. You must serve the JSON file via HTTP or use a public API for testing.
// Example using a placeholder API:
fetch("https://jsonplaceholder.typicode.com/users/1")
.then((response) => {
    if (!response.ok)
        {
        throw new Error("Network response was not Ok...!!!");
        }
    return response.json(); // converting tojson
})
.then((user) =>{
    userDiv.innerHTML = "<h3>User Info:</h3><p><strong>Name:</strong> " + user.name + "</p><p><strong>Email:</strong> " + user.email + "</p>";
})
.catch((error) => {
    userDiv.innerHTML = "<p style='color:red;'>Error : " + error.message + "</p>";
});
}