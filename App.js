fetch('https://jsonplaceholder.typicode.com/users')
.then(response => {
  if(!response.ok) {
    throw new Error('Error fetching data: ' + response.status);
  }
return(response.json());
})
.then(data => {
  const userDataDiv = document.getElementById('user-data');
  userDataDiv.innerHTML = ''; 
    data.forEach(user => {
      const userCard = document.createElement('div');
      userCard.classList.add('user-card');
      userCard.innerHTML = `
        <h2 class="user-name">${user.name}</h2>
        <p class="user-email"><strong>Email:</strong> ${user.email}</p>
        <p class="user-phone"><strong>Phone:</strong> ${user.phone}</p>
      `;
      userDataDiv.appendChild(userCard);
    });
  console.log(data);
})
.catch(error => {
  console.error('Error fetching data:', error);
});