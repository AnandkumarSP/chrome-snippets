function getItemName(ele) {
    return ele.querySelector('h3').innerText.replace(/^\s*\d+\s*\.\s*/, '');
}

function getInputObjects(getValue = false) {
    return $$('.row:not(.d-none) .v-list-item').reduce((acc, ele) => {
        acc[getItemName(ele)] = getValue ? parseInt(ele.querySelector('input').value || '0') : {
            value: parseInt(ele.querySelector('input').value || '0'),
            input: ele.querySelector('input'),
            decrement: Array.from(ele.querySelectorAll('button'))[0],
            increment: Array.from(ele.querySelectorAll('button'))[1],
        };
        return acc;
    }, {});
}

function loadValues(name, merge = false) {
    if (!name) return console.error(`Please specify a name to load.`);
    const savedValues = localStorage.getItem(name);

    if (savedValues) {
        const savedValuesObj = JSON.parse(savedValues);
        const objs = getInputObjects();
        const keys = Object.keys(objs);

        function getArrayForSize(size) {
            return Array(size).fill(1);
        }

        function clickButtonForTimes(button, times, itemName) {
            times && getArrayForSize(times).forEach(_ => button.dispatchEvent(new MouseEvent('click')));
        }
        // console.log("Input DOM Objects: ", objs);
        console.log("Loading: ", savedValuesObj);

        keys.forEach(k => {
            // If not merge, reset the value to zero
            merge ? null : clickButtonForTimes(objs[k].decrement, objs[k].value, k);
            // console.log(`Setting "${k}" to ${savedValuesObj[k]}`);
            clickButtonForTimes(objs[k].increment, savedValuesObj[k], k);
        });
    }
}

function saveValues(name) {
    if (!name) return console.error(`Please specify a name to save.`);
    localStorage.setItem(name, JSON.stringify(getInputObjects(true)));
}

console.log('loadValues(name, merge), saveValues(name)');
console.log(Object.keys(localStorage));

// BREAKPOINT: xhr.js -> if (!requestData) {
// a = JSON.parse(requestData);
// a.productRate = "71095.00";
// a.productOfferPrice = "56876.00";
// a.productSalesPrice = "14219.00";
// a.taxAmount = "853.00";
// requestData = JSON.stringify(a);

// a = JSON.parse(requestData);
// a.productRate = "54530.00";
// a.productOfferPrice = "43624.00";
// a.productSalesPrice = "10906.00";
// a.taxAmount = "654.00";
// requestData = JSON.stringify(a);
