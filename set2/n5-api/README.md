# N5 – Student REST API

**Name:** Justine Barlaan
**Section:** IV-BSIT B

A simple API for students, made with the built-in `http` module. The data is kept in an array, so it resets when the server restarts.

## How to Run

```bash
npm start
```

The server runs at `http://localhost:8000`.

## Endpoints

| Method | Endpoint | What it does | Success status |
|---|---|---|---|
| GET | `/api/students` | Returns all students | 200 |
| GET | `/api/students/:id` | Returns one student | 200 |
| POST | `/api/students` | Adds a new student from the JSON body | 201 |
| PUT | `/api/students/:id` | Updates an existing student | 200 |
| DELETE | `/api/students/:id` | Removes a student | 200 |

## Sample JSON Body (POST and PUT)

```json
{
  "name": "Ana Reyes",
  "course": "BSIT",
  "year": 1
}
```

POST needs all three fields. PUT only changes the fields you send.

## Error Responses

| Status | When it happens |
|---|---|
| 400 | The body is not valid JSON, or POST is missing a field |
| 404 | The student id or the URL does not exist |
| 405 | The method is not allowed on that URL |
