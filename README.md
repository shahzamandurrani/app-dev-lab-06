# Lab 06 starter — one working sign-up

```
npm install
npm run android
```

It boots to a **Sign Up** screen that really works. Type an email and a
password, press Sign up, and a row is created in the course database. The
screen then shows you the `id`, `email` and `createdAt` that came back.

**Backend:** `https://lab-backend-silk.vercel.app` — already wired, no key and
no `.env`. Use any email you like; the server rejects one that is taken.

## What you have been given

One flow, built the whole way down, so you can read the pattern once and then
repeat it. Open these four files **in this order**:

| # | File | What it is |
|---|---|---|
| 1 | `src/screens/SignUpScreen.js` | checks the form, then `dispatch(SignUpAction(...))` and stops. Nothing is awaited |
| 2 | `src/Store/Actions/AuthActions/signUpAction.js` | **describes** the request: `apiUrl`, `requestType`, `body`, and the redux types that carry the answer back |
| 3 | `src/Store/Sagas/SagaHelper.js` | the one `fetch` in the app. Reads that description, performs it, then `put`s `reduxActionType` on success or `reduxFailureType` on failure |
| 4 | `src/Store/Reducers/AuthReducer/AuthReducer.js` | listens for `SIGN_UP` (sets `submitting`) and for the two REDUX types (sets `user` or `error`) |

`src/Store/Sagas/AuthSaga/signUpSaga.js` is the glue, and it is three lines:
`takeEvery(SIGN_UP, fetchData)`.

## What you are adding

Everything else: log in, the session that survives a restart, the feed, posting,
liking, deleting, and the profile screens. **Every one of them is the same four
files again.** Adding a call means:

1. a type in `Actions/ActionTypes/ApiActionTypes.js`, and the pair that carries
   its answer in `ReduxActionTypes.js`;
2. an Action file next to `signUpAction.js`, copied and five fields changed;
3. a three-line watcher next to `signUpSaga.js` — **and add it to
   `Sagas/rootSaga.js`, or it will never hear its action**;
4. a `case` in a reducer.

You never write `fetch` again. If you find yourself writing one, the pattern has
been missed.

All seven paths are already in `src/Store/Constants.js`. **`API.md` beside this
file is the reference**: what each call sends, what it sends back, and every error it
can answer with, with real examples.

## Layout

```
src/
├── App.js                  Provider + which screen shows; no navigator yet
├── Store/
│   ├── Constants.js        base_url + the paths
│   ├── configureStore.js   createStore + applyMiddleware(sagaMiddleware)
│   ├── Actions/            ActionTypes/ + AuthActions/
│   ├── Reducers/           index.js (combineReducers) + AuthReducer/
│   └── Sagas/              SagaHelper.js, rootSaga.js, AuthSaga/
├── screens/                SignUpScreen, SignedUpScreen
├── components/             ScreenBackground, TextField, PrimaryButton, SocialRow, FormError
├── lib/
│   ├── credentials.js      three empty functions for you to write
│   └── validate.js         isEmail, and the date helpers you will need later
└── theme/                  colours, fonts, metrics
```

`SignedUpScreen.js` exists only to prove the round trip. Replace it once there
is a real app behind the sign-up.

## Two things worth knowing before you start

- **The form checks and the server checks are different jobs.** `isEmail`, the
  six-character rule and the passwords-match rule answer instantly and save a
  round trip. Whether an email is already taken can only be found out by asking.
  That is why the screen shows two errors in one line: `formError` for what the
  form rejected, `state.AUTH.error` for what the server said.
- **The password is sent and stored in plain text.** Deliberate for this lab so
  the data stays readable while you work. Real code needs hashing on the server
  and a short-lived token, never the password, on the device.
