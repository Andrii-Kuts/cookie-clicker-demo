class Upgrade {
    constructor(name, title, description, iconUrl, price, count) {
        this.name = name;
        this.title = title;
        this.description = description;
        this.iconUrl = iconUrl;
        this.price = price;
        this.count = count;
    }
}

const upgrades = [
    new Upgrade("clicker", "Clicker", "Clicks a cookie every second", "res/upgrade_icons/clicker.png", 15, 0),
    new Upgrade("worm", "Wrinkler", "Scary worm does cool stuff", "res/upgrade_icons/wrinkler.png", 1000, 0),
];

const cookieButton = document.getElementById("cookie_button");
const counterText = document.getElementById("counter_text");
let counter = 0;
let cookiesPerSecond = 0;
counterText.textContent = counter + " Cookie(s)";
cookieButton.addEventListener("click", (event) => {
    counter++;
    counterText.textContent = counter + " Cookie(s)";
})

function create(htmlStr) {
    var frag = document.createDocumentFragment(),
        temp = document.createElement('div');
    temp.innerHTML = htmlStr;
    while (temp.firstChild) {
        frag.appendChild(temp.firstChild);
    }
    return frag;
}

function buyUpgrade(name) {
    console.log(`We bought ${name}`);
}

const upgradesWindow = document.getElementById("upgrades_window");
for(let upgrade of upgrades) {
    var fragment = create(`
        <div class="upgrade">
            <div class="upgrade_icon_container">
                <img class="upgrade_icon" id="upgrade_icon" src="res/cookie.png">
                <a class="upgrade_price" id="upgrade_price">100$</a>
            </div>
            <div class="upgrade_body">
                <a class="upgrade_title" id="upgrade_title">Upgrade Text</a>
                <a class="upgrade_description" id="upgrade_description">This is a really cool upgrade</a>
            </div>
            <a class="upgrade_counter" id="upgrade_counter">x5</a>
        </div>`
    );

    const title = fragment.getElementById("upgrade_title");
    const description = fragment.getElementById("upgrade_description");
    const price = fragment.getElementById("upgrade_price");
    const counter = fragment.getElementById("upgrade_counter");
    const icon = fragment.getElementById("upgrade_icon");
    title.textContent = upgrade.title;
    description.textContent = upgrade.description;
    price.textContent = upgrade.price + "$";
    counter.textContent = "x" + upgrade.count;
    icon.setAttribute("src", upgrade.iconUrl);
    // TODO: fix ts
    counter.parentElement.addEventListener("click", (event) => buyUpgrade(upgrade.name));
    upgradesWindow.appendChild(fragment)
}