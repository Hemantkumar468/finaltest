// Please don't change the pre-written code
// Import the necessary modules here

export const users = [
  {
    id: 1,
    name: "coding ninjas",
    email: "ninja@gmail.com",
    image: "https://entrackr.com/storage/2022/10/Coding-Ninjas.jpg",
  },
];

export const updateUsers = (userData) => {
  // 1. Find the index of the user using the unique 'id'
  // Note: userData.id from the form is usually a string, so we convert to Number
  const index = users.findIndex((u) => u.id === Number(userData.id));

  // 2. If the user is found (index is not -1)
  if (index !== -1) {
    // 3. Update the user details in the array
    // We merge the existing user data with the new userData
    users[index] = { ...users[index], ...userData, id: Number(userData.id) };
    
    // 4. Return the updated user details (truthy value for the controller)
    return users[index];
  }

  // 5. If user is not found, gracefully return false
  return false;
};
