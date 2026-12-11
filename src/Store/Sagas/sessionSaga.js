import { call, put, takeEvery, takeLatest } from 'redux-saga/effects';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LoginAction } from '../Actions/AuthActions/loginAction';
import { REDUX_AUTH_SUCCESS, REDUX_AUTH_FAILED } from '../Actions/ActionTypes/ReduxActionTypes';

// 1. When the app starts, read AsyncStorage[cite: 17]
function* startupSaga() {
  try {
    const json = yield call([AsyncStorage, 'getItem'], 'credentials');
    if (json) {
      const { email, password } = JSON.parse(json);
      // Saved: send POST /api/users/login again[cite: 17]
      yield put(LoginAction(email, password));
    } else {
      // Nothing saved: stop submitting so the Welcome screen shows[cite: 17]
      yield put({ type: REDUX_AUTH_FAILED, payload: null });
    }
  } catch (e) {
    yield put({ type: REDUX_AUTH_FAILED, payload: null });
  }
}

// 2. Save credentials after a successful login or signup[cite: 17]
function* saveCredentials(action) {
  // The reply has no password, so take it from action.requestParams[cite: 17]
  if (action.requestParams && action.requestParams.body) {
    const { email, password } = action.requestParams.body;
    if (email && password) {
      yield call([AsyncStorage, 'setItem'], 'credentials', JSON.stringify({ email, password }));
    }
  }
}

// 3. Delete credentials on log out, or if the saved login fails (401/404)[cite: 17]
function* clearCredentials() {
  yield call([AsyncStorage, 'removeItem'], 'credentials');
}

export default function* sessionSaga() {
  yield takeLatest('APP_START', startupSaga);
  yield takeEvery(REDUX_AUTH_SUCCESS, saveCredentials);
  yield takeEvery('LOGOUT', clearCredentials);
  yield takeEvery(REDUX_AUTH_FAILED, clearCredentials); 
}