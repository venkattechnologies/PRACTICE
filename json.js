async function loadUser() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users/1"
        );
        if (!response.ok) {
            throw new Error("HTTP error: " + response.status);
        }
        const user = await response.json();
        console.log("Name:", user.name);
        console.log("Email:", user.email);
    } catch (error) {
        console.log("Could not load user:", error.message);
    }
}
loadUser();