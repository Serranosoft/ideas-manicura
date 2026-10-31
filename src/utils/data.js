import { translations } from "./localizations.js";

const TRENDING_CATEGORY_ORDER = [
    "Halloween",
    "Navidad",
    "Cat eye",
    "Efecto espejo",
    "Efecto metal",
    "Efecto aura",
    "Francesas",
    "Animal print",
    "3d",
    "Sencillas",
];

const trendingCategoryPriority = new Map(
    TRENDING_CATEGORY_ORDER.map((name, index) => [name, index])
);

export function fetchDesigns(acronym) {
    const categories = [
        {
            title: translations[acronym]["_mirrorTitle"],
            name: "Efecto espejo",
            image: "https://mollydigital.manu-scholz.com/wp-content/uploads/2025/07/unas-efecto-espejo-16_caury2.jpg",
        },
        {
            title: translations[acronym]["_metalTitle"],
            name: "Efecto metal",
            image: "https://mollydigital.manu-scholz.com/wp-content/uploads/2026/08/imgi_68_451491369_17932280528880938_8559504282600656063_n.jpg",
        },
        {
            title: translations[acronym]["_catEyeTitle"],
            name: "Cat eye",
            image: null,
            coverCategory: "cat-eye",
        },
        {
            title: translations[acronym]["_summerTitle"],
            name: "Verano",
            image: "https://mollydigital.manu-scholz.com/wp-content/uploads/2025/07/urfiyuzndiugvkblhisr.jpg",
        },
        {
            title: translations[acronym]["_flowersTitle"],
            name: "Flores",
            image: "https://mollydigital.manu-scholz.com/wp-content/uploads/2025/07/unas-flores-27_zocavc.jpg"
        },
        {
            title: translations[acronym]["_animalprintTitle"],
            name: "Animal print",
            image: "https://mollydigital.manu-scholz.com/wp-content/uploads/2025/07/gnhzjtrjthff3mbohia0.jpg"
        },
        {
            title: translations[acronym]["_coquetteTitle"],
            name: "Coquette",
            image: "https://mollydigital.manu-scholz.com/wp-content/uploads/2025/07/n9xpt96ugucakxw67pey.jpg"
        },
        {
            title: translations[acronym]["_springTitle"],
            name: "Primavera",
            image: "https://mollydigital.manu-scholz.com/wp-content/uploads/2025/07/kdxokdo9xt2ltwiip0yv.jpg"
        },
        {
            title: translations[acronym]["_frenchTitle"],
            name: "Francesas",
            image: "https://mollydigital.manu-scholz.com/wp-content/uploads/2025/07/kuhd2svxnqzdz2rnurqk.jpg"
        },
        {
            title: translations[acronym]["_simpleTitle"],
            name: "Sencillas",
            image: "https://mollydigital.manu-scholz.com/wp-content/uploads/2025/07/unas-sencillas-14_ro0kk0.jpg"
        },
        {
            title: translations[acronym]["_marbledTitle"],
            name: "Marmoladas",
            image: "https://mollydigital.manu-scholz.com/wp-content/uploads/2025/07/dtzfb8p5zpdv8zibo2he.jpg"
        },
        {
            title: translations[acronym]["_aestheticTitle"],
            name: "Aesthetic",
            image: "https://mollydigital.manu-scholz.com/wp-content/uploads/2025/07/unas-aesthetic-39_ngjs9o.jpg"
        },
        {
            title: translations[acronym]["_darkTitle"],
            name: "Oscuras",
            image: "https://mollydigital.manu-scholz.com/wp-content/uploads/2025/07/zadnxbrmz1pgjkuzb6ty.jpg"
        },
        {
            title: translations[acronym]["_babyboomerTitle"],
            name: "Baby boomer",
            image: "https://mollydigital.manu-scholz.com/wp-content/uploads/2025/07/ghzzygukcieuwzrdjcul.jpg",
        },
        {
            title: translations[acronym]["_halloweenTitle"],
            name: "Halloween",
            image: "https://mollydigital.manu-scholz.com/wp-content/uploads/2025/07/wmakvcu8v64hv0yw9n1k.jpg"
        },
        {
            title: translations[acronym]["_christmasTitle"],
            name: "Navidad",
            image: "https://mollydigital.manu-scholz.com/wp-content/uploads/2025/07/unas-de-navidad-17_d4fshp.jpg"
        },
        {
            title: translations[acronym]["_valentinesdayTitle"],
            name: "San Valentin",
            image: "https://mollydigital.manu-scholz.com/wp-content/uploads/2025/07/hvxvzyvqxenc7bnwdru1.jpg",
        },
        {
            title: translations[acronym]["_3dTitle"],
            name: "3d",
            image: "https://mollydigital.manu-scholz.com/wp-content/uploads/2025/07/p9uqaktfgoydektkepth.jpg"
        },
        {
            title: translations[acronym]["_auraTitle"],
            name: "Efecto aura",
            image: "https://mollydigital.manu-scholz.com/wp-content/uploads/2026/08/imgi_64_503125994_9966754770074370_8095702935586093364_n.jpg"
        },
        {
            title: translations[acronym]["_feriaTitle"],
            name: "Feria",
            image: "https://mollydigital.manu-scholz.com/wp-content/uploads/2026/08/imgi_22_672409560_18006111617880938_8033245900862141236_n.jpg"
        },
        {
            title: translations[acronym]["_matteTitle"],
            name: "Tono mate",
            image: "https://mollydigital.manu-scholz.com/wp-content/uploads/2025/07/cru9jhqxselnrbnlaqkv.jpg"
        }
    ];

    return categories.sort((first, second) => {
        const firstPriority = trendingCategoryPriority.get(first.name) ?? Number.MAX_SAFE_INTEGER;
        const secondPriority = trendingCategoryPriority.get(second.name) ?? Number.MAX_SAFE_INTEGER;
        return firstPriority - secondPriority;
    });
}
