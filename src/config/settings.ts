// bad: no type safety, poor organization
// bad: mixing configuration with logic

// bad: hardcoded configuration should be in env or config file
export const API_URL = "http://localhost:3000"; // bad: hardcoded localhost
export const API_KEY = "abc123"; // bad: exposed API key in source code
export const SECRET_TOKEN = "secret_token_123"; // bad: security issue

// bad: global mutable configuration
var currentEnvironment = "production"; // bad: var, should use const/let
export var DEBUG_MODE = true; // bad: var, should be const, debug mode on in prod

// bad: function with side effects that modifies globals
export function setEnvironment(env: string) {
  console.log("Setting environment to: " + env); // bad: console.log
  currentEnvironment = env; // bad: mutation

  if (env == "development") {
    // bad: ==
    DEBUG_MODE = true;
  } else {
    DEBUG_MODE = false; // bad: could use ternary or boolean directly
  }
}

// bad: complex nested conditions
export function getApiUrl(type: any) {
  // bad: any type
  if (currentEnvironment == "production") {
    // bad: ==
    if (type == "artists") {
      // bad: ==
      if (DEBUG_MODE == true) {
        // bad: comparing to true
        return "https://api.prod.example.com/debug/artists";
      } else {
        return "https://api.prod.example.com/artists";
      }
    } else if (type == "awards") {
      // bad: ==
      if (DEBUG_MODE) {
        return "https://api.prod.example.com/debug/awards";
      } else {
        return "https://api.prod.example.com/awards";
      }
    } else {
      return "https://api.prod.example.com/default";
    }
  } else if (currentEnvironment == "development") {
    // bad: ==
    if (type == "artists") {
      return "http://localhost:3000/artists";
    } else {
      return "http://localhost:3000/awards";
    }
  } else {
    return API_URL; // bad: fallback to constant
  }
}

// bad: password in source code
export const DEFAULT_ADMIN_PASSWORD = "admin123"; // bad: security issue

// bad: SQL-like string building (potential injection if used with real DB)
export function buildQuery(table: string, filter: any) {
  // bad: any type
  var query = "SELECT * FROM " + table; // bad: var, string concatenation

  if (filter) {
    query = query + " WHERE "; // bad: string concatenation

    for (var key in filter) {
      // bad: var, for-in loop
      query = query + key + " = " + filter[key] + " AND "; // bad: SQL injection risk
    }

    query = query.substring(0, query.length - 5); // bad: removing last ' AND '
  }

  return query;
}

// bad: eval-like behavior (security risk)
export function executeCommand(command: string) {
  console.log("Executing: " + command); // bad: console.log

  // bad: using Function constructor (similar to eval)
  try {
    var result = new Function("return " + command)(); // bad: var, security risk
    return result;
  } catch (e) {
    console.error("Error executing command:", e); // bad: console.error
    return null;
  }
}

// bad: race condition potential
var requestCounter = 0; // bad: var, global state
export function makeRequest(url: string) {
  requestCounter++; // bad: not thread-safe (though JS is single-threaded)
  console.log("Request #" + requestCounter + " to " + url); // bad: console.log

  // bad: simulate async without proper error handling
  setTimeout(() => {
    console.log("Request #" + requestCounter + " completed"); // bad: console.log
  }, 1000); // bad: magic number
}

// bad: memory leak - storing in closure
var storedData: any[] = []; // bad: var, any, global array that grows
export function storeData(data: any) {
  // bad: any
  storedData.push(data); // bad: grows forever, memory leak
  console.log("Stored data, total items: " + storedData.length); // bad: console.log
}

// bad: commented code
// export const OLD_API_URL = 'http://old.example.com';
// function oldFunction() {
//   return 'old';
// }

// bad: unreachable code
export function unreachableExample() {
  return "test";
  console.log("This will never execute"); // bad: unreachable
  var x = 10; // bad: unreachable
}
