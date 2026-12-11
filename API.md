# Lab 6 API

**Base URL:** `https://lab-backend-silk.vercel.app`

Everything is JSON. Every request that has a body must send the header
`Content-Type: application/json`. Every error comes back with a `message`
field, already written for a reader, so show it on screen as it is.

Passwords are sent and stored as plain text. That is on purpose for this lab so
you can read the data while you work. Real apps hash the password on the server
and keep a short-lived token, never the password, on the phone.

## The seven calls you need

| # | Call | Used by | In `Constants.js` | Status |
|---|---|---|---|---|
| 1 | `POST /api/users/signup` | Sign Up screen | `signUp` | **done for you** |
| 2 | `POST /api/users/login` | Login screen, and app start | `logIn` | you write it |
| 3 | `PUT /api/users/:id` | Edit Profile | `updateUser` + id | you write it |
| 4 | `GET /api/posts` | Feed, on focus | `posts` | you write it |
| 5 | `POST /api/posts` | Feed, Post button | `posts` | you write it |
| 6 | `POST /api/posts/:id/like` | Feed, heart | `like` + id + `/like` | you write it |
| 7 | `DELETE /api/posts/:id` | Feed, Delete | `post` + id | you write it |

Call 1 is already built, all the way from the screen to the reducer. Read those
files first, then copy the same four steps for calls 2 to 7.

---

## 1. `POST /api/users/signup`

Makes a new account.

**Send**

| Field | Needed | Note |
|---|---|---|
| `name` | yes | Your Sign Up screen has no name field, so send `""`. |
| `email` | yes | Must look like an email. Stored trimmed and lowercased. |
| `password` | yes | Cannot be empty. |
| `dob`, `gender` | no | Default to `""`. |

```json
{ "name": "", "email": "ayesha@mail.com", "password": "secret1" }
```

**Get back — `201`**

```json
{
  "id": 10,
  "name": "",
  "email": "ayesha@mail.com",
  "dob": "",
  "gender": "",
  "createdAt": 1791283271896
}
```

The password is never in a reply. `createdAt` is a number of milliseconds, so
`new Date(user.createdAt)` works.

**Errors** — `400` the email or password is not valid · `409` `Email is already in use`

---

## 2. `POST /api/users/login`

Signs in. You also send this one again every time the app starts.

**Send**

```json
{ "email": "ayesha@mail.com", "password": "secret1" }
```

**Get back — `200`**

```json
{
  "success": true,
  "user": {
    "id": 10,
    "name": "Ayesha Noor",
    "email": "ayesha@mail.com",
    "dob": "14/02/2001",
    "gender": "Female",
    "createdAt": 1791283271896
  }
}
```

**Careful:** login puts the user inside `user`, but signup sends the user on its
own. Unwrap it in one place so the rest of your code sees one shape.

**Errors**

```json
{ "success": false, "message": "Incorrect password" }
```

`401` `Incorrect password` · `404` `User not found` · `400` bad email or empty password

---

## 3. `PUT /api/users/:id`

Saves the profile. The `:id` is `user.id`.

**Send** — `name` and `email` are both required, even if only the name changed.
So send the current email back with the changes. Leave `dob` or `gender` out and
the saved value is kept.

```json
{ "name": "Ayesha Noor", "email": "ayesha@mail.com", "dob": "14/02/2001", "gender": "Female" }
```

**Get back — `200`**

```json
{
  "id": 10,
  "name": "Ayesha Noor",
  "email": "ayesha@mail.com",
  "dob": "14/02/2001",
  "gender": "Female",
  "createdAt": 1791283271896,
  "updatedAt": 1791284440065
}
```

**Errors** — `400` bad id, or a missing name or email · `404` `User not found` ·
`409` `Email is already in use` by somebody else

---

## 4. `GET /api/posts`

The whole feed. No parameters and no body.

**Get back — `200`**, an array, **newest first**. Do not sort it again.

```json
[
  {
    "id": 10,
    "text": "Do it yourself",
    "createdAt": 1791271614200,
    "media": null,
    "likes": [],
    "authorEmail": "afaq.khawar+1@granjur.com",
    "user": { "id": 6, "name": "Afaq Khawar", "email": "afaq.khawar+1@granjur.com" }
  }
]
```

Every post brings its author with it, in `user`. That is why the author lookup
you wrote in Lab 5 is deleted.

`content` and `created_at` are also in the reply. They are the same values as
`text` and `createdAt`. Use `text` and `createdAt`.

---

## 5. `POST /api/posts`

Writes a post.

**Send**

```json
{ "authorEmail": "ayesha@mail.com", "text": "Hello", "media": null }
```

With a photo, `media` is an object with a string `uri` and an optional
`fileName`. Any other shape is refused.

```json
{
  "authorEmail": "ayesha@mail.com",
  "text": "At the lab",
  "media": { "uri": "content://media/external/images/123", "fileName": "IMG_1.jpg" }
}
```

The `uri` is a path on **this** phone. It is saved as text, so the photo shows
on the phone that picked it and nowhere else.

**Get back — `201`**, the new post, same shape as a feed row.

**Errors** — `400` empty text, or a bad `media` · `404` no user has that email

---

## 6. `POST /api/posts/:id/like`

Likes **and** unlikes. One call does both: the server adds your email if it is
not there and removes it if it is, so your screen never has to know which.

**Send**

```json
{ "email": "ayesha@mail.com" }
```

**Get back — `200`**

```json
{ "id": 10, "likes": ["ayesha@mail.com"], "liked": true }
```

`likes` is the new full list. `liked` says whether this email is now in it. The
email is trimmed and lowercased first, so one person cannot like a post twice.

**Errors** — `400` bad id or bad email · `404` `Post not found`

---

## 7. `DELETE /api/posts/:id`

Removes a post. **This DELETE sends a body**, which `fetch` allows.

**Send**

```json
{ "authorEmail": "ayesha@mail.com" }
```

**Get back — `200`**

```json
{ "success": true, "message": "Post deleted" }
```

**Errors** — `400` bad id or missing owner · `403` `You can only delete your own
posts` · `404` `Post not found`

To see the `403`, make a second account or ask a classmate, then try to delete
one of their posts.

---

## When a request does not arrive at all

`fetch` only fails when the request never reached the server: no network, wrong
address. A `404` or a `500` is a normal reply, not a failure. `SagaHelper.js`
already splits the two and sends back
`Cannot reach the server. Check your connection.` for the first kind.
