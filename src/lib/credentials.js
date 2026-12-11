import AsyncStorage from '@react-native-async-storage/async-storage';

// The only thing this app saves on the phone.
//
// Users and posts live in the database now, so the device keeps just the key
// needed to log in again when the app starts. Nothing else goes in here, and
// the user object never does: it would go old as soon as anything changed on
// the server.
//
// What one key holds:
//
//   credentials -> { "email": "ayesha@mail.com", "password": "secret1" }
//
// Write the three functions below. Each one is two lines or less.

const KEY = 'credentials';

// Save the email and password as ONE value under KEY.
// AsyncStorage only stores strings, so turn the object into one first.
export async function saveCredentials(email, password) {}

// Read it back. Return the object { email, password }, or null when nothing
// has been saved yet. Remember that what comes out is a string.
export async function getCredentials() {}

// Remove the key. Used on log out, and when a saved password no longer works.
export async function clearCredentials() {}
