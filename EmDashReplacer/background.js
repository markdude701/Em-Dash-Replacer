const emDashRegex = /—/g;

const replaceEmDash = () => {
    document.body.innerHTML = document.body.innerHTML.replace(emDashRegex, '-');
};

setInterval(replaceEmDash, 1000);
});

