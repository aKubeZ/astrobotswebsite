fetch('/navbar/navbar.html')
    .then((response) => response.text())
    .then((text) => {
        const oldElement = document.getElementById('navbar')!;
        const newElement = new DOMParser().parseFromString(text, 'text/html')!.getElementById('navbar')!;
        // console.log(newElement);
        // console.log(text);
        oldElement.parentNode?.replaceChild(newElement, oldElement);
    });