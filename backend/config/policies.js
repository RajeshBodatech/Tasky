/**
 * Policy Mappings
 * (sails.config.policies)
 *
 * Policies are simple functions which run **before** your actions.
 *
 * For more information on configuring policies, check out:
 * https://sailsjs.com/docs/concepts/policies
 */

module.exports.policies = {


  '*': 'is-logged-in',

  // Bypass the `is-logged-in` policy for:
  // 'TaskController':true,
  // Allow public signup/signin
  'UserController': {
    'signup': true,
    'signin': true
  },
  
  

};
