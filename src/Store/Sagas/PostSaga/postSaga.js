import { takeEvery } from 'redux-saga/effects';
import { FETCH_POSTS, ADD_POST, LIKE_POST, DELETE_POST } from '../../Actions/ActionTypes/ApiActionTypes';
import fetchData from '../SagaHelper';

export default function* postSaga() {
  yield takeEvery(FETCH_POSTS, fetchData);
  yield takeEvery(ADD_POST, fetchData);
  yield takeEvery(LIKE_POST, fetchData);
  yield takeEvery(DELETE_POST, fetchData);
}