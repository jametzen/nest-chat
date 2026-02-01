const getInitialData = () => ({
    messages: {
        'ts-1767250800-111-111': {
            id: '111-111',
            ts: 1767250800,
            fromUserId: 'AAA-AAA',
            toChannelId: 'ABC-123',
            contents: 'Happy New Year!',
        },
        'ts-1767251000-222-222': {
            id: '222-222',
            ts: 1767251000,
            fromUserId: 'BBB-BBB',
            toChannelId: 'ABC-123',
            contents: 'Test message',
        },
        'ts-1767251200-333-333': {
            id: '333-333',
            ts: 1767251200,
            fromUserId: 'AAA-AAA',
            toChannelId: 'XYZ-789',
            contents: 'Another message',
        },
    },
});

let mockData = getInitialData();

function __resetMockData() {
    const initialData = getInitialData();
    mockData = initialData;
    module.exports.messages = initialData.messages;
}

module.exports = mockData;
module.exports.__resetMockData = __resetMockData;
module.exports.default = mockData;
