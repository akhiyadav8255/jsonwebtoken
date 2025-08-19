import jwt from "jsonwebtoken";
// Function to decrypt JWT back to original data
function decryptData()

{
let token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoiQWtzaGF5YSIsImFnZSI6MTksImlhdCI6MTc1NTU5ODAzMSwiZXhwIjoxNzU1NTk4NjMxfQ.F4b2tl9imXnu-9hUNDJvc2QutxR5wnReQzmUzFqBs4w"
let secretKey = "12345";
const decoded = jwt.verify(token, secretKey);
  console.log("Decrypted Data:", decoded);

}

decryptData();
