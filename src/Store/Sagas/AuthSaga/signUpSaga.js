import { takeEvery } from 'redux-saga/effects';
import { SIGN_UP } from '../../Actions/ActionTypes/ApiActionTypes';
import fetchData from '../SagaHelper';

// A watcher is three lines. It says "when this type is dispatched, hand the
// action to the worker" and nothing more. Every call you add gets one of
// these, and the body never changes.
export function* SignUpSaga() {
  yield takeEvery(SIGN_UP, fetchData);
}
