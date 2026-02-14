const testAppointment = async () => {
    // 1. Register/Login as Patient
    let token;
    try {
        const loginRes = await fetch('http://localhost:5000/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'test@example.com', password: 'password123' }) // Assuming this user exists
        });
        const loginData = await loginRes.json();
        if (!loginRes.ok) throw new Error('Login failed: ' + loginData.msg);
        token = loginData.token;
        console.log('Logged in, token:', token);
    } catch (e) {
        console.log("Could not login with existing user, trying to register a new one");
        const uniqueEmail = 'test' + Date.now() + '@example.com';
        const regRes = await fetch('http://localhost:5000/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                firstName: 'Test', lastName: 'Patient', phoneNumber: '0000000000',
                email: uniqueEmail, role: 'Patient', password: 'password123'
            })
        });
        const regData = await regRes.json();
        token = regData.token;
    }

    try {
        const response = await fetch('http://localhost:5000/api/users/doctors', {
            headers: { 'x-auth-token': token }
        });
        if (!response.ok) throw new Error(response.statusText);
        const doctors = await response.json();
        console.log('Doctors found:', doctors.length);
    } catch (err) {
        console.error('Test Failed:', err.message);
    }
};

testAppointment();
