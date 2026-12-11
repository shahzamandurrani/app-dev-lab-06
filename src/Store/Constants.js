// Every URL the app talks to, in one place. An action names a path from here
// rather than writing it out, so a change of server is a change of one line.
//
// The three with a trailing slash take an id after it:
//   constants.updateUser + user.id          -> /api/users/8
//   constants.post + post.id                -> /api/posts/10
//   constants.like + post.id + '/like'      -> /api/posts/10/like
//
// See API.md for what each one sends and what it sends back.
const constants = {
  base_url: 'http://10.0.2.2:3000',

  // users
  signUp: '/api/users/signup', //      POST   done for you in the starter
  logIn: '/api/users/login', //        POST
  updateUser: '/api/users/', //        PUT    + id

  // posts
  posts: '/api/posts', //              GET and POST
  post: '/api/posts/', //              DELETE + id
  like: '/api/posts/', //              POST   + id + '/like'
};

export default constants;
