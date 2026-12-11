import { LOGIN } from '../ActionTypes/ApiActionTypes';
import { REDUX_AUTH_SUCCESS, REDUX_AUTH_FAILED } from '../ActionTypes/ReduxActionTypes';
import constants from '../../Constants';

export function LoginAction(email, password) {
  return {
    type: LOGIN,
    payload: {
      apiUrl: constants.login,
      requestType: 'POST',
      body: { email, password },
      reduxActionType: REDUX_AUTH_SUCCESS,
      reduxFailureType: REDUX_AUTH_FAILED,
    },
  };
}

export function LogoutAction() {
  return { type: 'LOGOUT' };
}