import { all } from 'redux-saga/effects';
import { SignUpSaga } from './AuthSaga/signUpSaga';
import loginSaga from './AuthSaga/loginSaga';
import sessionSaga from './sessionSaga';
import editProfileSaga from './AuthSaga/editProfileSaga';
import postSaga from './PostSaga/postSaga';

// Every watcher, started once and left running for the life of the app.
// Add each new watcher to this list, or it will never hear its action.
export default function* rootSaga() {
  yield all([SignUpSaga(), loginSaga(), sessionSaga(), editProfileSaga(), postSaga()]);
}
