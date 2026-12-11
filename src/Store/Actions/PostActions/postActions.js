import { FETCH_POSTS, ADD_POST, LIKE_POST, DELETE_POST } from '../ActionTypes/ApiActionTypes';
import { REDUX_POSTS_SUCCESS, REDUX_POSTS_FAILED } from '../ActionTypes/ReduxActionTypes';
import constants from '../../Constants';

const BASE_URL = constants.baseUrl || 'https://lab-backend-silk.vercel.app';

export function FetchPostsAction() {
  return {
    type: FETCH_POSTS,
    payload: {
      apiUrl: constants.posts,
      requestType: 'GET',
      reduxActionType: REDUX_POSTS_SUCCESS,
      reduxFailureType: REDUX_POSTS_FAILED,
    },
  };
}

export function AddPostAction(authorEmail, text, media, onSuccess, onFailure) {
  return {
    type: ADD_POST,
    payload: {
      apiUrl: constants.posts,
      requestType: 'POST',
      body: { authorEmail, text, media },
      reduxActionType: 'IGNORE_SUCCESS', // We refetch the whole list on success
      reduxFailureType: REDUX_POSTS_FAILED,
      onSuccess,
      onFailure,
    },
  };
}

export function LikePostAction(id, email, onSuccess) {
  return {
    type: LIKE_POST,
    payload: {
      apiUrl: constants.like + id + '/like',
      requestType: 'POST',
      body: { email },
      reduxActionType: 'IGNORE_SUCCESS',
      reduxFailureType: REDUX_POSTS_FAILED,
      onSuccess,
    },
  };
}

export function DeletePostAction(id, authorEmail, onSuccess) {
  return {
    type: DELETE_POST,
    payload: {
      apiUrl: constants.post + id,
      requestType: 'DELETE',
      body: { authorEmail },
      reduxActionType: 'IGNORE_SUCCESS',
      reduxFailureType: REDUX_POSTS_FAILED,
      onSuccess,
    },
  };
}