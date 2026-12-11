import { REDUX_POSTS_SUCCESS, REDUX_POSTS_FAILED } from '../../Actions/ActionTypes/ReduxActionTypes';

const initialState = {
  items: [],
  error: null,
};

export default function PostReducer(state = initialState, action) {
  switch (action.type) {
    case REDUX_POSTS_SUCCESS:
      return {
        ...state,
        // The API returns the array of posts, which SagaHelper attaches to action.payload
        items: action.payload, 
        error: null,
      };
    case REDUX_POSTS_FAILED:
      return {
        ...state,
        error: action.payload,
      };
    default:
      return state;
  }
}