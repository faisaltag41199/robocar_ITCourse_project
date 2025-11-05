
function validateSignUp(){
    
    const name = document.getElementById('nameInput').value.trim();
    const email = document.getElementById('emailInput').value.trim();
    const password = document.getElementById('passInput').value.trim();
    const errorMsg = document.getElementById('errorMsg');


    if(name===''){
        errorMsg.textContent = 'Name cannot be empty.';
        return false;
    }
    
    if(email === '' || password === '') {
        errorMsg.textContent = 'Email and Password cannot be empty.';
        return false;
    }

    // Simple email format check
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(email)) {
        errorMsg.textContent = 'Please enter a valid email address.';
        return false;
    }

      // 3️⃣ Password length validation
    if (password.length < 6){
        errorMsg.textContent = "Password must be at least 6 characters long.";
        return false;
    }

    // Clear any previous error messages
    errorMsg.textContent = '';
    alert('Create New Account Success!');

    return true;
}