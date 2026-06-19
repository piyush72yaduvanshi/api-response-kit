# Error Responses

Error helpers make API error responses consistent across your application.

---

# badRequest()

Status Code:

```http
400 Bad Request
```

Example:

```js
response.badRequest(
  res,
  "Invalid Request Body"
);
```

Output:

```json
{
  "success": false,
  "message": "Invalid Request Body",
  "errors": null
}
```

---

# unauthorized()

Status Code:

```http
401 Unauthorized
```

Example:

```js
response.unauthorized(
  res,
  "Invalid Token"
);
```

Output:

```json
{
  "success": false,
  "message": "Invalid Token",
  "errors": null
}
```

---

# forbidden()

Status Code:

```http
403 Forbidden
```

Example:

```js
response.forbidden(
  res,
  "Access Denied"
);
```

Output:

```json
{
  "success": false,
  "message": "Access Denied",
  "errors": null
}
```

---

# notFound()

Status Code:

```http
404 Not Found
```

Example:

```js
response.notFound(
  res,
  "User Not Found"
);
```

Output:

```json
{
  "success": false,
  "message": "User Not Found",
  "errors": null
}
```

---

# conflict()

Status Code:

```http
409 Conflict
```

Example:

```js
response.conflict(
  res,
  "Email Already Exists"
);
```

Output:

```json
{
  "success": false,
  "message": "Email Already Exists",
  "errors": null
}
```

---

# internalError()

Status Code:

```http
500 Internal Server Error
```

Example:

```js
response.internalError(
  res,
  "Something Went Wrong"
);
```

Output:

```json
{
  "success": false,
  "message": "Something Went Wrong",
  "errors": null
}
```

---

# validationError()

Used when user input validation fails.

Example:

```js
response.validationError(
  res,
  {
    email: "Email is required",
    password: "Password is required"
  }
);
```

Output:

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

# Best Practices

Use:

* badRequest() for invalid requests
* unauthorized() for invalid authentication
* forbidden() for permission issues
* notFound() when resource doesn't exist
* conflict() for duplicate data
* validationError() for validation failures
* internalError() for server errors
