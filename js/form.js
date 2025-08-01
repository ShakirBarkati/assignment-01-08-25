function submitForm(event) {
  event.preventDefault(); // form ka default reload behavior rokne ke liye

  // Step 3: Data get karo input fields se
  let firstName = document.getElementById("fName").value;
  let lastName = document.getElementById("lName").value;
  firstName.value = " ";
  lastName.value = " ";
  // Step 4: Check karo ya display karo
  alert("First Name: " + firstName + "\nLast Name: " + lastName);
}
