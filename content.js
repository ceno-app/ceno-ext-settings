// content.js
console.log("content.js loaded", location.href);
// const send = () => 
//     browser.runtime.sendMessage({
//   type: "dom",
//   url: location.href,
//   title: document.title,
//   html: document.documentElement.outerHTML
// });

function send() {
    if (document.title === "Error Page") {
        browser.runtime.sendMessage({ 
            type: "dom",
            url: location.href,
            title: document.title,
            showCustomErrorPage: true,
            html: document.documentElement.outerHTML 
        })
    }
}

window.addEventListener("load", send);

let t;
new MutationObserver(() => { clearTimeout(t); t = setTimeout(send, 300); })
  .observe(document.documentElement, { subtree: true, childList: true, attributes: true, characterData: true });