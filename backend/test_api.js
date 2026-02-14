const testRegister = async () => {
    try {
        const response = await fetch('http://localhost:5000/api/auth/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                firstName: 'John',
                lastName: 'Doe',
                phoneNumber: '1234567890',
                email: 'test' + Date.now() + '@example.com',
                role: 'Patient',
                password: 'password123'
            })
        });

        if (!response.ok) {
            const error = await response.text();
            throw new Error(`HTTP error! status: ${response.status}, message: ${error}`);
        }

        const data = await response.json();
        console.log('Register Success:', data);
    } catch (err) {
        console.error('Register Failed:', err.message);
    }
};

testRegister();
