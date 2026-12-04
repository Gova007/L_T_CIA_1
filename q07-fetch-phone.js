// Q7: Fetch and display a user's phone number
fetch("https://jsonplaceholder.typicode.com/users/3")
  .then(response => response.json())
  .then(user => console.log(user.phone));
