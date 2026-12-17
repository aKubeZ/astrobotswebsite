fetch('/pages/navbar/navbar.html')
    .then((response) => response.text())
    .then((text) => {
        const oldElement = document.getElementById('navbar')!;
        const newElement = new DOMParser().parseFromString(text, 'text/html')!.getElementById('navbar')!;
        oldElement.parentNode?.replaceChild(newElement, oldElement);
    });