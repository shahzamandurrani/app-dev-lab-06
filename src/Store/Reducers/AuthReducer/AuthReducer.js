import { SIGN_UP, CLEAR_ERROR } from '../../Actions/ActionTypes/ApiActionTypes';
import { REDUX_AUTH_SUCCESS, REDUX_AUTH_FAILED } from '../../Actions/ActionTypes/ReduxActionTypes';

const initialState = {
  user: null,
  submitting: false, // a sign-up is in flight
  error: '',
};

// A reducer listens for two kinds of type. The API type says a request has
// just been sent, which is what turns the button into "Creating account...".
// The REDUX types say what came back.
export default function AuthReducer(state = initialState, action) {
  switch (action.type) {
    case SIGN_UP:
      return { ...state, submitting: true, error: '' };

    case REDUX_AUTH_SUCCESS:
      return { ...state, user: action.payload, submitting: false, error: '' };

    case REDUX_AUTH_FAILED:
      return { ...state, submitting: false, error: action.payload };

    case CLEAR_ERROR:
      return { ...state, error: '' };

    default:
      return state;
  }
}
