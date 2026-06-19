# Pagination

Pagination helper provides a standard structure for paginated APIs.

---

# Why Pagination?

Imagine you have:

```text
10000 Users
50000 Products
100000 Orders
```

Returning everything in one request is inefficient.

Pagination helps return data in chunks.

---

# Syntax

```js
response.paginate(
  res,
  data,
  page,
  limit,
  total
);
```

---

# Example

```js
app.get("/users", (req, res) => {

  const users = [
    {
      id: 1,
      name: "John"
    },
    {
      id: 2,
      name: "Jane"
    }
  ];

  response.paginate(
    res,
    users,
    1,
    10,
    100
  );

});
```

---

# Output

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "John"
    },
    {
      "id": 2,
      "name": "Jane"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  }
}
```

---

# Explanation

| Property   | Description           |
| ---------- | --------------------- |
| page       | Current page          |
| limit      | Items per page        |
| total      | Total records         |
| totalPages | Total pages available |

---

# MongoDB Example

```js
const page = Number(req.query.page) || 1;
const limit = Number(req.query.limit) || 10;

const skip = (page - 1) * limit;

const users = await User.find()
  .skip(skip)
  .limit(limit);

const total = await User.countDocuments();

response.paginate(
  res,
  users,
  page,
  limit,
  total
);
```

---

# Best Practices

✅ Always return pagination object

✅ Include total count

✅ Use page & limit query parameters

✅ Keep response structure consistent

This makes frontend pagination implementation much easier.
