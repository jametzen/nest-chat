const initialData = {
    'AAA-AAA': {
        id: 'AAA-AAA',
        userName: 'jametzen',
        first: 'Jeremiah',
        last: 'Metzen',
        token: 'Abc123xyz!#454',
    },
    'BBB-BBB': {
        id: 'BBB-BBB',
        userName: 'testuser',
        first: 'Test',
        last: 'User',
        token: 'TestToken123',
    },
};

let mockData = { ...initialData };

function __resetMockData() {
    mockData = { ...initialData };
    Object.keys(initialData).forEach((key) => {
        module.exports[key] = initialData[key];
    });
}

Object.assign(module.exports, mockData);
module.exports.__resetMockData = __resetMockData;
module.exports.default = mockData;
