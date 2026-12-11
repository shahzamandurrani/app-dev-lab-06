import { takeEvery } from 'redux-saga/effects';
import { LOGIN } from '../../Actions/ActionTypes/ApiActionTypes';
import fetchData from '../SagaHelper';

export default function* loginSaga() {
  yield takeEvery(LOGIN, fetchData);
}