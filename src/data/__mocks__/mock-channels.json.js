const getInitialData = () => ({
    'ABC-123': {
        name: "Jeremiah's lily pad",
        type: 'Channel',
        createdOn: '2026-01-01',
        currentSubject: 'Test test',
        members: ['AAA-AAA'],
        recentMessages: ['111-111'],
    },
    'XYZ-789': {
        name: 'Test Channel',
        type: 'Channel',
        createdOn: '2026-01-15',
        currentSubject: 'Testing',
        members: ['AAA-AAA', 'BBB-BBB'],
        recentMessages: [],
    },
});

let mockData = getInitialData();

function __resetMockData() {
    const initialData = getInitialData();
    mockData = initialData;
    Object.keys(initialData).forEach((key) => {
        module.exports[key] = initialData[key];
    });
}

Object.assign(module.exports, mockData);
module.exports.__resetMockData = __resetMockData;
module.exports.default = mockData;
