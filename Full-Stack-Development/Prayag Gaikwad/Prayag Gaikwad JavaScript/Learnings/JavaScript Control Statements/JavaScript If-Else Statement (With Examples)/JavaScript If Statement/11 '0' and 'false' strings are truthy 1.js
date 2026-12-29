// Any non-empty string is truthy, even if its text says "false" or "0".

const flagFromApi = "false";
const countText = "0";

if (flagFromApi) {
    console.log('String "false" is still truthy');
}

if (countText) {
    console.log('String "0" is still truthy');
}