// bad: mixing types and logic, no separation
// bad: file should be named with PascalCase if exporting React components

import { artists } from "@/data/mockData";

// bad: global mutable state
var globalAwardCache: any = null; // bad: any type
var lastFetchTime = 0; // bad: not using Date

// bad: function that mutates global state
export function initAwardCache() {
  console.log("Initializing award cache"); // bad: console.log
  globalAwardCache = {}; // bad: mutation

  // bad: inefficient nested loops
  for (var i = 0; i < artists.length; i++) {
    // bad: var
    if (artists[i].awards) {
      for (var j = 0; j < artists[i].awards.length; j++) {
        var award = artists[i].awards[j];
        if (!globalAwardCache[award]) {
          globalAwardCache[award] = [];
        }
        globalAwardCache[award].push(artists[i]);
      }
    }
  }

  lastFetchTime = Date.now();
  console.log(
    "Cache initialized with " +
      Object.keys(globalAwardCache).length +
      " awards",
  ); // bad: string concatenation
}

// bad: function depends on global state
export function getAwardCache() {
  if (globalAwardCache == null) {
    // bad: == instead of ===
    initAwardCache(); // bad: side effect in getter
  }
  return globalAwardCache;
}

// bad: function with unclear purpose and side effects
export function updateAwardCache(artistId: string, newAwards: any[]) {
  // bad: any
  console.log("Updating cache for artist: " + artistId); // bad: console.log

  // bad: no validation
  var artist = artists.find((a) => a.id == artistId); // bad: ==
  if (artist) {
    artist.awards = newAwards; // bad: direct mutation of imported data
    initAwardCache(); // bad: rebuilding entire cache
  }
}

// bad: function returns different types
export function getArtistAwards(artistId: any) {
  // bad: any type
  if (!artistId) {
    return null; // bad: inconsistent return type
  }

  var artist = artists.find((a) => a.id == artistId); // bad: var, ==

  if (artist) {
    if (artist.awards) {
      return artist.awards;
    } else {
      return []; // bad: returning empty array instead of null
    }
  }

  return undefined; // bad: three different return types (null, array, undefined)
}

// bad: function with too many responsibilities
export const processAwards = (operation: string, data: any) => {
  // bad: any, unclear parameters
  console.log("Processing awards: " + operation); // bad: console.log

  switch (operation) {
    case "count":
      var count = 0; // bad: var
      for (var i = 0; i < artists.length; i++) {
        if (artists[i].awards) {
          count += artists[i].awards.length;
        }
      }
      return count;

    case "filter":
      var result: any[] = []; // bad: any
      for (var i = 0; i < artists.length; i++) {
        if (artists[i].awards && artists[i].awards.includes(data)) {
          result.push(artists[i]);
        }
      }
      return result;

    case "search":
      // bad: case-sensitive search
      var matches: any = []; // bad: any
      for (var i = 0; i < artists.length; i++) {
        if (artists[i].awards) {
          for (var j = 0; j < artists[i].awards.length; j++) {
            if (artists[i].awards[j].indexOf(data) > -1) {
              // bad: indexOf
              matches.push(artists[i].awards[j]);
            }
          }
        }
      }
      return matches;

    default:
      return null; // bad: inconsistent return types
  }
};

// bad: commented out code
// function oldFunction() {
//   return 'old';
// }

// bad: dead code
if (false) {
  console.log("This will never execute");
}

// bad: unused export
export const UNUSED_CONSTANT = "not used anywhere";

// bad: magic strings as constants
export const AWARD_TYPES = {
  TYPE1: "type1",
  TYPE2: "type2",
  // bad: incomplete enum
};
