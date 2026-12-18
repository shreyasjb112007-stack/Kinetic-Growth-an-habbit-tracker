# Kinetic Growth — API Contract

> **Source of truth for frontend ↔ backend communication.**
> Base URL (dev): `http://localhost:3001`
> All protected routes require `Authorization: Bearer <jwt>` header.

---

## Auth

### POST /auth/register
**Request**
```json
{ "email": "user@example.com", "password": "secret123", "name": "Alex" }
```
**Response 201**
```json
{ "token": "<jwt>", "user": { "id": "cuid", "email": "...", "name": "..." } }
```

### POST /auth/login
**Request**
```json
{ "email": "user@example.com", "password": "secret123" }
```
**Response 200**
```json
{ "token": "<jwt>", "user": { "id": "cuid", "email": "...", "name": "..." } }
```

---

## Habits

### GET /habits
**Response 200**
```json
[
  {
    "id": "cuid",
    "name": "Morning Run",
    "category": "Health & Fitness",
    "icon": "directions_run",
    "color": "#10b981",
    "frequency": "daily",
    "reminderTime": "06:30",
    "isActive": true,
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
]
```

### POST /habits
**Request**
```json
{
  "name": "Morning Run",
  "category": "Health & Fitness",
  "icon": "directions_run",
  "color": "#10b981",
  "frequency": "daily",
  "reminderTime": "06:30"
}
```
**Response 201** — same shape as single habit object above

### PATCH /habits/:id
**Request** (partial)
```json
{ "name": "Evening Run", "isActive": false }
```
**Response 200** — updated habit object

### DELETE /habits/:id
**Response 204** — no body (soft delete, sets isActive=false)

---

## Habit Logs

### POST /habits/:id/log
Mark a habit complete or incomplete for a specific date.
**Request**
```json
{ "date": "2024-05-14", "completed": true }
```
**Response 200**
```json
{
  "id": "cuid",
  "habitId": "cuid",
  "date": "2024-05-14",
  "completed": true,
  "completedAt": "2024-05-14T08:45:00.000Z"
}
```

---

## Stats

### GET /habits/:id/stats
**Response 200**
```json
{
  "habitId": "cuid",
  "currentStreak": 14,
  "longestStreak": 24,
  "weeklyCompletion": 0.71,
  "last30Days": [
    { "date": "2024-04-15", "completed": true },
    { "date": "2024-04-16", "completed": false }
  ]
}
```

---

## Dashboard

### GET /dashboard/summary
**Response 200**
```json
{
  "greeting": "Good morning, Alex!",
  "todayDate": "2024-05-14",
  "weeklyPercent": 0.70,
  "overallStreak": 14,
  "todayHabits": [
    {
      "id": "cuid",
      "name": "Morning Run",
      "category": "Health & Fitness",
      "icon": "directions_run",
      "color": "#10b981",
      "completedToday": true,
      "completedAt": "2024-05-14T06:45:00.000Z",
      "currentStreak": 14
    }
  ],
  "weeklyOverview": [
    { "day": "Mon", "completed": 5, "total": 5 },
    { "day": "Tue", "completed": 4, "total": 5 },
    { "day": "Wed", "completed": 5, "total": 5 },
    { "day": "Thu", "completed": 3, "total": 5 },
    { "day": "Fri", "completed": 5, "total": 5 },
    { "day": "Sat", "completed": 4, "total": 5 },
    { "day": "Sun", "completed": 0, "total": 5 }
  ]
}
```

---

## Recommendations

### GET /recommendations
**Response 200**
```json
{
  "categories": ["All", "Morning", "Health", "Mindfulness", "Focus", "Growth", "Evening"],
  "habits": [
    {
      "id": "rec-1",
      "name": "Morning Meditation",
      "description": "Start your day with 10 minutes of mindfulness",
      "category": "Morning",
      "icon": "self_improvement",
      "color": "#10b981",
      "estimatedTime": "10 min",
      "difficulty": "Easy"
    }
  ]
}
```

---

## Error Responses

All errors follow:
```json
{ "error": "Human-readable message" }
```

| Status | Meaning |
|---|---|
| 400 | Bad request / validation failure |
| 401 | Missing or invalid JWT |
| 403 | Forbidden (resource belongs to another user) |
| 404 | Resource not found |
| 409 | Conflict (e.g. email already registered) |
| 500 | Internal server error |
