// Q8: Display multiple users using forEach()
fetch("https://jsonplaceholder.typicode.com/users")
  .then(response => response.json())
  .then(users => {
    users.forEach(user => console.log(user.name));
  });
