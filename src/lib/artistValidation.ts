// bad: file with duplicate logic and high complexity

import { artists } from "@/data/mockData";

// bad: long function with high cyclomatic complexity
export function validateArtistData(artist: any) {
  // bad: any type
  console.log("Validating artist:", artist); // bad: console.log

  // bad: deeply nested conditions
  if (artist) {
    if (artist.id) {
      if (artist.id.length > 0) {
        if (artist.name) {
          if (artist.name.length > 0) {
            if (artist.name.length < 100) {
              if (artist.bio) {
                if (artist.bio.length > 0) {
                  if (artist.bio.length < 1000) {
                    if (artist.country) {
                      if (artist.country.length > 0) {
                        if (artist.awards) {
                          if (Array.isArray(artist.awards)) {
                            if (artist.awards.length >= 0) {
                              return true; // bad: deeply nested return
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }

  return false;
}

// bad: duplicate validation logic with slight differences
export function checkArtistValid(artistData: any) {
  // bad: any, different name for same thing
  if (!artistData) return false;

  if (
    artistData.id == null ||
    artistData.id == undefined ||
    artistData.id == ""
  ) {
    // bad: multiple checks, ==
    return false;
  }

  if (
    artistData.name == null ||
    artistData.name == undefined ||
    artistData.name == ""
  ) {
    return false;
  }

  if (
    artistData.bio == null ||
    artistData.bio == undefined ||
    artistData.bio == ""
  ) {
    return false;
  }

  return true;
}

// bad: another duplicate with different implementation
export function isValidArtist(obj: any) {
  // bad: any, third version of same logic
  var valid = true; // bad: var

  if (!obj.id) valid = false;
  if (!obj.name) valid = false;
  if (!obj.bio) valid = false;

  return valid;
}

// bad: copy-pasted code block 1
export function getArtistById1(id: string) {
  for (var i = 0; i < artists.length; i++) {
    // bad: var
    if (artists[i].id == id) {
      // bad: ==
      return artists[i];
    }
  }
  return null;
}

// bad: copy-pasted code block 2
export function getArtistById2(artistId: string) {
  for (var i = 0; i < artists.length; i++) {
    // bad: var, duplicate code
    if (artists[i].id == artistId) {
      // bad: ==
      return artists[i];
    }
  }
  return null;
}

// bad: copy-pasted code block 3
export function findArtist(id: string) {
  for (var i = 0; i < artists.length; i++) {
    // bad: var, duplicate code
    if (artists[i].id == id) {
      // bad: ==
      return artists[i];
    }
  }
  return null;
}

// bad: complex function doing too many things
export function processArtistInfo(artist: any, operation: string, params: any) {
  // bad: any types
  console.log("Processing artist info"); // bad: console.log

  var result: any; // bad: var, any

  // bad: long switch with complex cases
  switch (operation) {
    case "format":
      result = {
        fullName: artist.name,
        description: artist.bio,
        location: artist.country,
        achievements: artist.awards,
      };
      break;

    case "validate":
      if (artist.id && artist.name && artist.bio) {
        result = true;
      } else {
        result = false;
      }
      break;

    case "transform":
      result = artist.name.toUpperCase() + " - " + artist.country;
      break;

    case "calculate":
      if (artist.awards) {
        result = artist.awards.length * 10; // bad: magic number
      } else {
        result = 0;
      }
      break;

    case "merge":
      result = { ...artist, ...params }; // bad: shallow merge might cause issues
      break;

    case "extract":
      if (params == "name") {
        // bad: ==
        result = artist.name;
      } else if (params == "bio") {
        result = artist.bio;
      } else if (params == "awards") {
        result = artist.awards;
      } else {
        result = artist;
      }
      break;

    default:
      result = artist;
  }

  return result;
}

// bad: another long function with high complexity
export function filterArtists(criteria: any) {
  // bad: any
  var filtered: any[] = []; // bad: var, any

  for (var i = 0; i < artists.length; i++) {
    // bad: var
    var artist = artists[i];
    var shouldInclude = true; // bad: var

    if (criteria.country) {
      if (artist.country != criteria.country) {
        // bad: !=
        shouldInclude = false;
      }
    }

    if (criteria.minAwards) {
      if (!artist.awards || artist.awards.length < criteria.minAwards) {
        shouldInclude = false;
      }
    }

    if (criteria.maxAwards) {
      if (artist.awards && artist.awards.length > criteria.maxAwards) {
        shouldInclude = false;
      }
    }

    if (criteria.nameContains) {
      if (!artist.name.includes(criteria.nameContains)) {
        shouldInclude = false;
      }
    }

    if (criteria.hasAwards) {
      if (!artist.awards || artist.awards.length == 0) {
        // bad: ==
        shouldInclude = false;
      }
    }

    if (shouldInclude) {
      filtered.push(artist);
    }
  }

  return filtered;
}

// bad: commented out old code
// function oldFilter() {
//   return artists.filter(a => a.id);
// }
// var oldVar = 'test';
