# API Activity Demonstration System

A simple JavaScript classroom activity that demonstrates REST API HTTP status codes and GraphQL send/receive operations.

## Folder Structure

```
Activity/
│
├── GraphQL/
│   └── send-and-receive.js
│
├── RestAPI/
│   ├── 200.js
│   ├── 201.js
│   ├── 401.js
│   ├── 404.js
│   └── 405.js
│
└── README.md
```

## Requirements

- **Node.js** version 18 or higher
- No additional packages or dependencies needed

## How to Run

Open a terminal, navigate to the `Activity` folder, then run any file individually using `node`:

### REST API Examples

```bash
node RestAPI/200.js
node RestAPI/201.js
node RestAPI/401.js
node RestAPI/404.js
node RestAPI/405.js
```

### GraphQL Example

```bash
node GraphQL/send-and-receive.js
```

## REST API Summary

| File     | HTTP Method | Status Code             | Description                          |
| -------- | ----------- | ----------------------- | ------------------------------------ |
| `200.js` | GET         | 200 OK                  | Successfully retrieves student data  |
| `201.js` | POST        | 201 Created             | Creates a new student record         |
| `401.js` | PUT         | 401 Unauthorized        | Rejected due to missing auth         |
| `404.js` | PATCH       | 404 Not Found           | Student does not exist               |
| `405.js` | DELETE      | 405 Method Not Allowed  | HTTP method not allowed on endpoint  |

## GraphQL Summary

| File                  | Description                                      |
| --------------------- | ------------------------------------------------ |
| `send-and-receive.js` | Demonstrates sending a query and receiving data   |
