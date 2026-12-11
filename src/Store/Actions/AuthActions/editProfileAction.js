import { EDIT_PROFILE } from '../ActionTypes/ApiActionTypes';
import { REDUX_AUTH_SUCCESS, REDUX_AUTH_FAILED } from '../ActionTypes/ReduxActionTypes';
import constants from '../../Constants';

export function EditProfileAction(id, name, email, dob, gender, onSuccess, onFailure) {
  return {
    type: EDIT_PROFILE,
    payload: {
      // Uses the constant exactly as instructed in your Constants.js file
      apiUrl: constants.updateUser + id, 
      requestType: 'PUT',
      body: { name, email, dob, gender },
      reduxActionType: REDUX_AUTH_SUCCESS, 
      reduxFailureType: REDUX_AUTH_FAILED,
      onSuccess,
      onFailure,
    },
  };
}