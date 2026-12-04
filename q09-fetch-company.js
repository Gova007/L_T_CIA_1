// Q9: Fetch and display company information
fetch("https://jsonplaceholder.typicode.com/users/4")
  .then(response => response.json())
  .then(user => {
    console.log("Company: " + user.company.name);
    console.log("Website: " + user.website);
  });
