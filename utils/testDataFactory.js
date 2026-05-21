class TestDataFactory {
    static getValidUserData() {
        return {
            name: 'John Doe',
            email: 'john.doe@example.com',
            phone: '1234567890',
            address: '123 Main St'
        };
    }

    static getInvalidUserData() {
        return {
            name: '',
            email: 'invalid-email',
            phone: 'abc',
            address: ''
        };
    }

    static getBoundaryData() {
        return {
            name: 'A'.repeat(100), // Long name
            email: 'a@b.c',
            phone: '1',
            address: 'Short'
        };
    }

    static getEdgeCaseData() {
        return {
            name: '123!@#',
            email: 'test@domain.co.uk',
            phone: '+1-234-567-8901',
            address: 'Line1\nLine2'
        };
    }

    static getRandomData() {
        const names = ['Alice', 'Bob', 'Charlie'];
        const emails = ['alice@test.com', 'bob@test.com', 'charlie@test.com'];
        return {
            name: names[Math.floor(Math.random() * names.length)],
            email: emails[Math.floor(Math.random() * emails.length)],
            phone: Math.floor(Math.random() * 10000000000).toString(),
            address: 'Random Address ' + Math.floor(Math.random() * 100)
        };
    }

    static getCountries() {
        return ['United States', 'Canada', 'India'];
    }

    static getDays() {
        return ['monday', 'wednesday', 'friday'];
    }

    static getColors() {
        return ['Red', 'Blue'];
    }
}

module.exports = TestDataFactory;