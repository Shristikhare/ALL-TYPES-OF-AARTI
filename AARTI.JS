const aartis = {
    ganesh: {
        title: "🚩 Ganesh Ji Aarti",
        text: `जय गणेश जय गणेश जय गणेश देवा।
मैया जाकी पार्वती पिता महादेवा॥`
    },
    shiv: {
        title: "🕉️ Shiv Ji Aarti",
        text: `ॐ जय शिव ओंकारा, स्वामी जय शिव ओंकारा।
ब्रह्मा विष्णु सदाशिव अर्जुन उमा धारा॥`
    },
    durga: {
        title: "✨ Durga Mata Aarti",
        text: `जय अम्बे गौरी, मैया जय श्यामा गौरी।
तुमको निसदिन ध्यावत, हरि ब्रह्मा शिवरी॥`
    },
    diwali: {
        title: "🌟 Diwali Laxmi Aarti",
        text: `ॐ जय लक्ष्मी माता, मैया जय लक्ष्मी माता।
तुमको निसदिन सेवत, हरि विष्णु विधाता॥`
    }
};

function openAarti(name) {
    document.getElementById('aartiTitle').innerText = aartis[name].title;
    document.getElementById('aartiText').innerText = aartis[name].text;
    document.getElementById('popup').style.display = "block";
}

function closePopup() {
    document.getElementById('popup').style.display = "none";
}
