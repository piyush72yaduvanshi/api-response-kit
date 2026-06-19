![npm](https://img.shields.io/npm/v/api-response-kit)
![downloads](https://img.shields.io/npm/dm/api-response-kit)
![license](https://img.shields.io/npm/l/api-response-kit)

# Response Kit

A lightweight, developer-friendly utility for standardized API responses in Express.js and Node.js applications.

Stop writing repetitive response code in every project.

## Features

* Standard Success Responses
* Standard Error Responses
* Validation Error Handling
* Pagination Support
* TypeScript Support
* ESM + CommonJS Support
* Lightweight & Zero Dependencies

---

## Installation

```bash
npm install response-kit
```

---

## Quick Start

### CommonJS

```js
const response = require("response-kit");
```

### ESM

```js
import response from "response-kit";
```

---

## Basic Usage

### Success Response

```js
app.get("/user", (req, res) => {
  const user = {
    id: 1,
    name: "John Doe",
    email: "john@example.com"
  };

  response.success(
    res,
    user,
    "User fetched successfully"
  );
});
```

Output

```json
{
  "success": true,
  "message": "User fetched successfully",
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

---

### Created Response

```js
app.post("/user", (req, res) => {
  const user = {
    id: 1,
    name: "John Doe"
  };

  response.created(
    res,
    user,
    "User created successfully"
  );
});
```

Status Code

```text
201 Created
```

---

## Error Responses

### Bad Request

```js
response.badRequest(
  res,
  "Invalid Request"
);
```

Output

```json
{
  "success": false,
  "message": "Invalid Request",
  "errors": null
}
```

---

### Unauthorized

```js
response.unauthorized(
  res,
  "Invalid Token"
);
```

---

### Forbidden

```js
response.forbidden(
  res,
  "Access Denied"
);
```

---

### Not Found

```js
response.notFound(
  res,
  "User Not Found"
);
```

---

### Conflict

```js
response.conflict(
  res,
  "Email Already Exists"
);
```

---

### Internal Server Error

```js
response.internalError(
  res,
  "Something Went Wrong"
);
```

---

## Validation Error

```js
response.validationError(
  res,
  {
    email: "Email is required",
    password: "Password is required"
  }
);
```

Output

```json
{
  "success": false,
  "message": "Validation Failed",
  "errors": {
    "email": "Email is required",
    "password": "Password is required"
  }
}
```

---

## Pagination

```js
response.paginate(
  res,
  users,
  1,
  10,
  100
);
```

Output

```json
{
  "success": true,
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  }
}
```

---

## API Reference

| Method            | Description               |
| ----------------- | ------------------------- |
| success()         | Send success response     |
| created()         | Send 201 created response |
| badRequest()      | Send 400 response         |
| unauthorized()    | Send 401 response         |
| forbidden()       | Send 403 response         |
| notFound()        | Send 404 response         |
| conflict()        | Send 409 response         |
| internalError()   | Send 500 response         |
| validationError() | Send validation errors    |
| paginate()        | Send paginated response   |

---

## TypeScript

Type definitions are included.

```ts
import response from "response-kit";

response.success(res, user);
```

No additional setup required.

---

## Examples

Check examples folder for complete working examples.

```bash
examples/
├── commonjs-example.js
└── esm-example.js
```

---

## License

MIT

---

## Author

Piyush Yadav
