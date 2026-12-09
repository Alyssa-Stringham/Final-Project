export function getLocalStorage(key) {
    console.log(localStorage.getItem(key));
    return JSON.parse(localStorage.getItem(key));

}

export function setLocalStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}