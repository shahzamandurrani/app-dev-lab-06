import { SIGN_UP, CLEAR_ERROR } from '../ActionTypes/ApiActionTypes';
import { REDUX_AUTH_SUCCESS, REDUX_AUTH_FAILED } from '../ActionTypes/ReduxActionTypes';
import constants from '../../Constants';

// An action does not call the server. It describes the call it wants: where to
// send it, how, with what body, and which redux type carries the answer back.
// One worker in SagaHelper reads that description and performs it.
//
// Copy this file for every other call you add. Only the five fields change.
export function SignUpAction(email, password, onSuccess, onFailure) {
  return {
    type: SIGN_UP,
    payload: {
      apiUrl: constants.signUp,
      requestType: 'POST',
      // The screen collects only an email and a password, so the name is sent
      // empty and filled in later on Edit Profile.
      body: { name: '', email, password },
      reduxActionType: REDUX_AUTH_SUCCESS,
      reduxFailureType: REDUX_AUTH_FAILED,
      onSuccess,
      onFailure,
    },
  };
}

export function ClearErrorAction() {
  return { type: CLEAR_ERROR };
}
