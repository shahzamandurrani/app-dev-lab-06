import { put } from 'redux-saga/effects';
import constants from '../Constants';

// ONE worker for every request in the app.
//
// It never knows which call it is performing. The action brought the whole
// description with it -- the path, the method, the body, and the redux type
// that carries the answer back -- so this file is written once and every new
// endpoint is a new Action file, not new network code.
//
// A saga hands an action here with:
//   apiUrl           the path, appended to constants.base_url
//   requestType      GET / POST / PUT / DELETE
//   body             sent as JSON on anything but a GET
//   reduxActionType  put with the response when the server answers 2xx
//   reduxFailureType put with the message when it does not
//   onSuccess        optional callback, for work that is not store state
//   onFailure        optional callback, same
function* fetchData(action) {
  const request = action?.payload || action;

  const completeUrl = constants.base_url + request.apiUrl;
  const options = {
    method: request.requestType || 'GET',
    headers: { 'Content-Type': 'application/json' },
  };
  // A GET carries no body. fetch rejects outright if one is attached.
  if (request.body !== undefined && options.method !== 'GET') {
    options.body = JSON.stringify(request.body);
  }

  let response;
  try {
    response = yield fetch(completeUrl, options);
  } catch (e) {
    // fetch only rejects when the request never reached the server at all:
    // no network, wrong host, DNS. A 404 or a 500 resolves normally.
    yield* fail(request, 'Cannot reach the server. Check your connection.', 0);
    return;
  }

  // Read as text first: an error page may be HTML rather than JSON, and a 200
  // may carry no body at all. JSON.parse on either would throw.
  const text = yield response.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch (e) {
    data = null;
  }

  if (!response.ok) {
    yield* fail(request, data?.message || `Request failed (${response.status})`, response.status);
    return;
  }

  // Login answers { success, user }; every other call answers the thing
  // itself. Unwrapping here is what lets one reducer handle both.
  const payload = data && data.user !== undefined ? data.user : data;

  if (request.reduxActionType) {
    // requestParams carries the body back to the reducer, which is how the
    // password typed on the login form reaches the saga that saves it.
    yield put({ type: request.reduxActionType, payload, requestParams: request.body });
  }
  if (typeof request.onSuccess === 'function') {
    request.onSuccess(payload);
  }
}

function* fail(request, message, status) {
  if (request.reduxFailureType) {
    yield put({ type: request.reduxFailureType, payload: message, status });
  }
  if (typeof request.onFailure === 'function') {
    request.onFailure({ message, status });
  }
}

export default fetchData;
