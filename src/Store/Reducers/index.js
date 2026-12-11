import { combineReducers } from 'redux';
import AuthReducer from './AuthReducer/AuthReducer';
import PostReducer from './PostReducer/PostReducer'; // Add this import

const rootReducer = combineReducers({
  AUTH: AuthReducer,
  POSTS: PostReducer, // Add this line
});

export default rootReducer;