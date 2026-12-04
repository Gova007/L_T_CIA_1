// Q6: Simple AJAX fetch request - display the user's name
fetch("https://jsonplaceholder.typicode.com/users/1")
  .then(response => response.json())
  .then(user => console.log(user.name));
