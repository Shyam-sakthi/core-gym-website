// keeps the gender + level the user picked, so every page knows the plan
function save(key, value) {
    try {
        localStorage.setItem("core-" + key, value);
    } catch (e) {}
}

function load(key) {
    try {
        return localStorage.getItem("core-" + key);
    } catch (e) {
        return null;
    }
}

const levels = ["beginner", "intermediate", "advanced"];
const levelNames = { beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced" };
// choices come in the link hash, e.g. third.html#women or four.html#women-beginner
const picked = location.hash.slice(1).split("-");
let fromLink = { gender: null, level: null };

picked.forEach(function (word) {
    if (word === "men" || word === "women") fromLink.gender = word;
    if (levels.includes(word)) fromLink.level = word;
});

let gender = fromLink.gender || load("gender") || "men";
let level = fromLink.level || load("level") || "beginner";

if (fromLink.gender) save("gender", gender);
if (fromLink.level) save("level", level);

// mobile menu
const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector(".menu");

if (menuBtn && menu) {
    menuBtn.addEventListener("click", function () {
        const open = menu.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", open);
    });
}

// third.html - carry the gender into the stage links
document.querySelectorAll("[data-level]").forEach(function (link) {
    link.href = "four.html#" + gender + "-" + link.dataset.level;
});

// four.html - fill in the plan
const planTitle = document.querySelector("#plan-title");
const planFor = document.querySelector("#plan-for");
const athlete = document.querySelector("#athlete");

function showPlan() {
    if (planTitle) planTitle.textContent = levelNames[level] + " plan";
    if (planFor) planFor.textContent = gender === "women" ? "Training for women." : "Training for men.";

    const i = levels.indexOf(level);
    document.querySelectorAll("[data-l]").forEach(function (cell) {
        cell.textContent = cell.dataset.l.split("/")[i];
    });
}

if (athlete && gender === "women") {
    athlete.src = "images/women.webp";
    athlete.alt = "Woman training with dumbbells";
}

document.querySelectorAll('input[name="level"]').forEach(function (input) {
    input.checked = input.value === level;
    input.addEventListener("change", function () {
        level = input.value;
        save("level", level);
        showPlan();
    });
});

showPlan();

// workout tabs
const tabs = document.querySelectorAll('[role="tab"]');

function openTab(tab) {
    tabs.forEach(function (t) {
        const selected = t === tab;
        t.setAttribute("aria-selected", selected);
        t.tabIndex = selected ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !selected;
    });
}

tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
        openTab(tab);
    });

    tab.addEventListener("keydown", function (e) {
        let next = null;
        if (e.key === "ArrowRight") next = tabs[(index + 1) % tabs.length];
        if (e.key === "ArrowLeft") next = tabs[(index - 1 + tabs.length) % tabs.length];
        if (next) {
            next.focus();
            openTab(next);
        }
    });
});

// no autoplay for people who turned motion off
const demo = document.querySelector(".tip video");

if (demo && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    demo.pause();
    demo.removeAttribute("autoplay");
    demo.controls = true;
}
