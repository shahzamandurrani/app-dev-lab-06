import { takeEvery } from 'redux-saga/effects';
import { EDIT_PROFILE } from '../../Actions/ActionTypes/ApiActionTypes';
import fetchData from '../SagaHelper';

export default function* editProfileSaga() {
  yield takeEvery(EDIT_PROFILE, fetchData);
}