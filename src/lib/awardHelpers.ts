// bad: no file header, no documentation
// bad: inconsistent naming, poor organization

// bad: unused export
export const helper1 = () => {};

// bad: magic numbers everywhere
export function calculateSomething(x: any) {
  // bad: any type, unclear name
  if (x > 100) {
    return x * 1.5 + 200; // bad: magic numbers
  }
  return x * 0.8; // bad: magic number
}

// bad: copy-pasted code
export const getAwardsList = (artists: any) => {
  // bad: any type
  var awards = []; // bad: var
  for (var i = 0; i < artists.length; i++) {
    // bad: var, c-style loop
    if (artists[i].awards) {
      for (var j = 0; j < artists[i].awards.length; j++) {
        if (!awards.includes(artists[i].awards[j])) {
          awards.push(artists[i].awards[j]);
        }
      }
    }
  }
  return awards;
};

// bad: duplicate logic
export const getUniqueAwards = (artists: any) => {
  let result: any[] = []; // bad: any
  artists.forEach((artist: any) => {
    // bad: any
    if (artist.awards) {
      artist.awards.forEach((award: any) => {
        // bad: any
        if (result.indexOf(award) === -1) {
          // bad: indexOf instead of includes
          result.push(award);
        }
      });
    }
  });
  return result;
};

// bad: function does too many things
export function processArtistData(data: any, type: any, flag: any) {
  // bad: unclear parameters
  console.log("Processing artist data..."); // bad: console.log

  if (type == "awards") {
    // bad: == instead of ===
    if (flag == true) {
      // bad: comparing boolean to true
      var temp = []; // bad: var, unclear name
      for (var i = 0; i < data.length; i++) {
        temp.push(data[i].awards);
      }
      return temp;
    } else {
      return data;
    }
  } else if (type == "country") {
    // bad: == instead of ===
    var countries = []; // bad: var
    for (let artist of data) {
      countries.push(artist.country);
    }
    return countries;
  }

  return null; // bad: inconsistent return types
}

// bad: deeply nested function
export const filterArtistsByAward = (artists: any[], awardName: string) => {
  var filtered: any = []; // bad: any type

  if (artists) {
    // bad: unnecessary null check
    if (artists.length > 0) {
      // bad: unnecessary check
      for (var i = 0; i < artists.length; i++) {
        // bad: var
        if (artists[i]) {
          // bad: unnecessary check
          if (artists[i].awards) {
            // bad: deep nesting
            if (artists[i].awards.length > 0) {
              for (var j = 0; j < artists[i].awards.length; j++) {
                if (artists[i].awards[j] == awardName) {
                  // bad: ==
                  filtered.push(artists[i]);
                  break;
                }
              }
            }
          }
        }
      }
    }
  }

  return filtered;
};

// bad: unused function
function unused() {
  console.log("never called");
}

// bad: commented out code
// export const oldFunction = () => {
//   return 'old';
// }
// const x = 10;
// var y = 20;

// bad: inconsistent style
export const CountAwards = (artistId: string, artists: any[]) => {
  // bad: no spaces, any type
  var count = 0; // bad: var, no space
  for (var i = 0; i < artists.length; i++) {
    // bad: no spaces
    if (artists[i].id == artistId) {
      // bad: ==
      if (artists[i].awards) {
        count = artists[i].awards.length;
      } // bad: single line if
    }
  }
  return count;
};
