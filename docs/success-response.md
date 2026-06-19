# Success Responses

Success responses are used when an operation completes successfully.

---

# success()

Use this method when data is fetched successfully.

## Syntax

```js
response.success(
  res,
  data,
  message
);
```

## Example

```js
app.get("/users", (req, res) => {
  const users = [
    {
      id: 1,
      name: "John"
    }
  ];

  response.success(
    res,
    users,
    "Users fetched successfully"
  );
});
```

---

## Output

```json
{
  "success": true,
  "message": "Users fetched successfully",
  "data": [
    {
      "id": 1,
      "name": "John"
    }
  ]
}
```

---

# created()

Use this helper after creating a new resource.

Examples:

* User Registration
* Product Creation
* Order Creation

---

## Syntax

```js
response.created(
  res,
  data,
  message
);
```

---

## Example

```js
app.post("/users", (req, res) => {
  const user = {
    id: 1,
    name: "John"
  };

  response.created(
    res,
    user,
    "User created successfully"
  );
});
```

---

## Output

```json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "id": 1,
    "name": "John"
  }
}
```

---

## Status Code

```http
201 Created
```

---

# Best Practices

✅ Use success() for fetching data

✅ Use created() for creating resources

❌ Don't use success() after creating resources

❌ Don't manually write JSON responses if using API Response Kit
