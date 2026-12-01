const WORDPRESS_UPLOADS = "https://mollydigital.manu-scholz.com/wp-content/uploads/2026/09";
const WORDPRESS_UPLOADS_OCTOBER = "https://mollydigital.manu-scholz.com/wp-content/uploads/2026/10";
const WORDPRESS_UPLOADS_DECEMBER = "https://mollydigital.manu-scholz.com/wp-content/uploads/2026/12";

const localized = (es, en) => ({ es, en });

const material = (id, es, en, productId) => ({
    id,
    name: localized(es, en),
    ...(productId ? { productId } : {}),
});

const buildSteps = (prefix, definitions, uploadsBase = WORDPRESS_UPLOADS, extension = "jpg") => definitions.map(([
    imageNumber,
    instructionEs,
    instructionEn,
    toolEs,
    toolEn,
]) => ({
    image: `${uploadsBase}/${prefix}-${imageNumber}.${extension}`,
    instruction: localized(instructionEs, instructionEn),
    tool: localized(toolEs, toolEn),
}));

export const guideCategories = [
    {
        id: "navidad",
        title: localized("Navidad", "Christmas"),
        cover: `${WORDPRESS_UPLOADS_DECEMBER}/navidad-arbol-navidad-6.webp`,
        designs: [
            {
                id: "arbol-navidad",
                title: localized("Árbol de Navidad", "Christmas tree"),
                cover: `${WORDPRESS_UPLOADS_DECEMBER}/navidad-arbol-navidad-6.webp`,
                filters: ["navidad"],
                materials: [
                    material("kit", "Base y top coat", "Base coat and top coat", "kit_semipermanente_jodsone_36_piezas"),
                    material("colors", "Gel blanco, verde con glitter y colores para los adornos", "White gel, green glitter gel and colours for the ornaments", "painting_gel_biutee_12_colores"),
                    material("strass", "Estrella dorada y adornos pequeños", "Gold star and small ornaments", "strass_beadsland_dorado"),
                    material("brushes", "Pincel plano, pincel fino y dotting tool", "Flat brush, fine brush and dotting tool", "pinceles_nail_art_sularpek"),
                    material("lamp", "Lámpara UV/LED", "UV/LED lamp", "lampara_uv_led_sunuv"),
                ],
                steps: buildSteps("navidad-arbol-navidad", [
                    [1, "Aplica dos capas finas de gel blanco y cura cada una.", "Apply two thin coats of white gel, curing each one.", "Gel blanco y lámpara", "White gel and lamp"],
                    [2, "Traza una línea horizontal fina de glitter verde en el centro de la uña.", "Paint a thin horizontal line of green glitter across the centre of the nail.", "Pincel fino y gel verde con glitter", "Fine brush and green glitter gel"],
                    [3, "Engrosa la franja verde para crear la base del árbol.", "Thicken the green band to create the base of the tree.", "Pincel plano y gel verde con glitter", "Flat brush and green glitter gel"],
                    [4, "Lleva el gel hacia arriba en capas cada vez más estrechas hasta formar un triángulo.", "Build the gel upwards in gradually narrower layers to form a triangle.", "Pincel fino", "Fine brush"],
                    [5, "Distribuye adornos de colores por el árbol y cura el diseño.", "Space coloured ornaments across the tree and cure the design.", "Dotting tool y geles de colores", "Dotting tool and coloured gels"],
                    [6, "Coloca la estrella, añade los últimos destellos y sella sin perder el relieve.", "Add the star and final sparkles, then seal without flattening the texture.", "Estrella, top coat y lámpara", "Star, top coat and lamp"],
                ], WORDPRESS_UPLOADS_DECEMBER, "webp"),
            },
            {
                id: "bastones-caramelo",
                title: localized("Bastones de caramelo", "Candy canes"),
                cover: `${WORDPRESS_UPLOADS_DECEMBER}/navidad-baston-caramelo-4.webp`,
                filters: ["navidad"],
                materials: [
                    material("kit", "Base y top coat", "Base coat and top coat", "kit_semipermanente_jodsone_36_piezas"),
                    material("colors", "Gel blanco y rojo", "White and red gel", "painting_gel_biutee_12_colores"),
                    material("brushes", "Dotting tool y pincel fino", "Dotting tool and fine brush", "pinceles_nail_art_sularpek"),
                    material("lamp", "Lámpara UV/LED", "UV/LED lamp", "lampara_uv_led_sunuv"),
                ],
                steps: buildSteps("navidad-baston-caramelo", [
                    [1, "Cubre la uña con gel blanco y cura hasta conseguir una base uniforme.", "Cover the nail with white gel and cure to create an even base.", "Gel blanco y lámpara", "White gel and lamp"],
                    [2, "Marca pequeños pares de puntos rojos siguiendo curvas repartidas por la uña.", "Add small pairs of red dots along curves spaced across the nail.", "Dotting tool y gel rojo", "Dotting tool and red gel"],
                    [3, "Añade trazos blancos sobre cada grupo para definir las rayas de los bastones.", "Add white strokes over each group to define the candy-cane stripes.", "Pincel fino y gel blanco", "Fine brush and white gel"],
                    [4, "Completa el estampado, cura y sella toda la uña con top coat.", "Complete the pattern, cure and seal the whole nail with top coat.", "Top coat y lámpara", "Top coat and lamp"],
                ], WORDPRESS_UPLOADS_DECEMBER, "webp"),
            },
            {
                id: "copo-nieve",
                title: localized("Copo de nieve", "Snowflake"),
                cover: `${WORDPRESS_UPLOADS_DECEMBER}/navidad-copo-nieve-5.webp`,
                filters: ["navidad"],
                materials: [
                    material("kit", "Base y top coat", "Base coat and top coat", "kit_semipermanente_jodsone_36_piezas"),
                    material("colors", "Gel azul y blanco", "Blue and white gel", "painting_gel_biutee_12_colores"),
                    material("brushes", "Pincel liner extrafino", "Extra-fine liner brush", "pinceles_nail_art_sularpek"),
                    material("lamp", "Lámpara UV/LED", "UV/LED lamp", "lampara_uv_led_sunuv"),
                ],
                steps: buildSteps("navidad-copo-nieve", [
                    [1, "Aplica una base azul intensa y cura por completo.", "Apply a deep blue base and cure fully.", "Gel azul y lámpara", "Blue gel and lamp"],
                    [2, "Desde un mismo punto lateral, dibuja tres ramas principales en blanco.", "From one point at the side, paint three main branches in white.", "Pincel liner y gel blanco", "Liner brush and white gel"],
                    [3, "Añade pequeñas bifurcaciones a ambos lados de cada rama.", "Add small forks to both sides of each branch.", "Pincel liner extrafino", "Extra-fine liner brush"],
                    [4, "Extiende las ramificaciones manteniendo el dibujo fino y equilibrado.", "Extend the branches while keeping the design fine and balanced.", "Pincel liner extrafino", "Extra-fine liner brush"],
                    [5, "Completa el centro y las últimas puntas del copo.", "Complete the centre and the final snowflake tips.", "Pincel fino y gel blanco", "Fine brush and white gel"],
                    [6, "Cura el diseño, aplica top coat y sella también el borde libre.", "Cure the design, apply top coat and seal the free edge too.", "Top coat y lámpara", "Top coat and lamp"],
                ], WORDPRESS_UPLOADS_DECEMBER, "webp"),
            },
            {
                id: "traje-papa-noel",
                title: localized("Traje de Papá Noel", "Santa suit"),
                cover: `${WORDPRESS_UPLOADS_DECEMBER}/navidad-cuerpo-papa-noel-4.webp`,
                filters: ["navidad"],
                materials: [
                    material("kit", "Base y top coat", "Base coat and top coat", "kit_semipermanente_jodsone_36_piezas"),
                    material("colors", "Gel rojo, blanco, negro y plateado", "Red, white, black and silver gel", "painting_gel_biutee_12_colores"),
                    material("brushes", "Pincel plano y pincel fino", "Flat brush and fine brush", "pinceles_nail_art_sularpek"),
                    material("lamp", "Lámpara UV/LED", "UV/LED lamp", "lampara_uv_led_sunuv"),
                ],
                steps: buildSteps("navidad-cuerpo-papa-noel", [
                    [1, "Aplica una base roja uniforme y cura.", "Apply an even red base and cure.", "Gel rojo y lámpara", "Red gel and lamp"],
                    [2, "Pinta una franja blanca ancha en vertical y remata el borde libre en blanco.", "Paint a wide vertical white panel and finish the free edge in white.", "Pincel plano y gel blanco", "Flat brush and white gel"],
                    [3, "Cruza el centro con una franja negra recta para formar el cinturón.", "Paint a straight black band across the centre to form the belt.", "Pincel plano y gel negro", "Flat brush and black gel"],
                    [4, "Dibuja la hebilla plateada, cura todos los detalles y sella.", "Paint the silver buckle, cure all the details and seal.", "Pincel fino, gel plateado y top coat", "Fine brush, silver gel and top coat"],
                ], WORDPRESS_UPLOADS_DECEMBER, "webp"),
            },
            {
                id: "galleta-jengibre",
                title: localized("Galleta de jengibre", "Gingerbread cookie"),
                cover: `${WORDPRESS_UPLOADS_DECEMBER}/navidad-galleta-jengibre-8.webp`,
                filters: ["navidad"],
                materials: [
                    material("kit", "Base y top coat", "Base coat and top coat", "kit_semipermanente_jodsone_36_piezas"),
                    material("colors", "Gel nude, marrón, blanco y rojo", "Nude, brown, white and red gel", "painting_gel_biutee_12_colores"),
                    material("brushes", "Pincel fino y dotting tool", "Fine brush and dotting tool", "pinceles_nail_art_sularpek"),
                    material("lamp", "Lámpara UV/LED", "UV/LED lamp", "lampara_uv_led_sunuv"),
                ],
                steps: buildSteps("navidad-galleta-jengibre", [
                    [1, "Aplica una base nude y cura.", "Apply a nude base and cure.", "Gel nude y lámpara", "Nude gel and lamp"],
                    [2, "Dibuja un círculo marrón para formar la cabeza.", "Paint a brown circle to form the head.", "Pincel fino y gel marrón", "Fine brush and brown gel"],
                    [3, "Alarga la forma hacia abajo para crear el cuerpo.", "Extend the shape downwards to create the body.", "Pincel fino y gel marrón", "Fine brush and brown gel"],
                    [4, "Añade los dos brazos a ambos lados del cuerpo.", "Add both arms to the sides of the body.", "Pincel de detalle", "Detail brush"],
                    [5, "Completa las piernas y corrige el contorno de la figura.", "Complete the legs and refine the figure's outline.", "Pincel de detalle", "Detail brush"],
                    [6, "Pinta en blanco los ojos, la sonrisa y los bordes ondulados.", "Paint the eyes, smile and wavy icing details in white.", "Dotting tool y gel blanco", "Dotting tool and white gel"],
                    [7, "Coloca dos botones rojos en el centro y cura.", "Add two red buttons in the centre and cure.", "Dotting tool y gel rojo", "Dotting tool and red gel"],
                    [8, "Sella la galleta y el borde libre con una capa uniforme de top coat.", "Seal the cookie and free edge with an even layer of top coat.", "Top coat y lámpara", "Top coat and lamp"],
                ], WORDPRESS_UPLOADS_DECEMBER, "webp"),
            },
            {
                id: "gorro-papa-noel",
                title: localized("Gorro de Papá Noel", "Santa hat"),
                cover: `${WORDPRESS_UPLOADS_DECEMBER}/navidad-gorro-papa-noel-4.webp`,
                filters: ["navidad"],
                materials: [
                    material("kit", "Base y top coat", "Base coat and top coat", "kit_semipermanente_jodsone_36_piezas"),
                    material("colors", "Gel nude, rojo, blanco y glitter", "Nude, red, white and glitter gel", "painting_gel_biutee_12_colores"),
                    material("brushes", "Pincel fino y dotting tool", "Fine brush and dotting tool", "pinceles_nail_art_sularpek"),
                    material("lamp", "Lámpara UV/LED", "UV/LED lamp", "lampara_uv_led_sunuv"),
                ],
                steps: buildSteps("navidad-gorro-papa-noel", [
                    [1, "Sobre la base nude, dibuja un triángulo rojo ligeramente curvado.", "Over the nude base, paint a slightly curved red triangle.", "Pincel fino y gel rojo", "Fine brush and red gel"],
                    [2, "Añade un pompón blanco redondo en la punta del gorro.", "Add a round white pom-pom to the tip of the hat.", "Dotting tool y gel blanco", "Dotting tool and white gel"],
                    [3, "Forma el borde blanco con puntos unidos en una franja ondulada.", "Create the white trim with joined dots in a scalloped band.", "Dotting tool", "Dotting tool"],
                    [4, "Agrega glitter al pompón y al borde, cura y sella.", "Add glitter to the pom-pom and trim, cure and seal.", "Glitter, top coat y lámpara", "Glitter, top coat and lamp"],
                ], WORDPRESS_UPLOADS_DECEMBER, "webp"),
            },
            {
                id: "mickey-navideno",
                title: localized("Mickey navideño", "Christmas Mickey"),
                cover: `${WORDPRESS_UPLOADS_DECEMBER}/navidad-mickey-navideno-7.webp`,
                filters: ["navidad"],
                materials: [
                    material("kit", "Base y top coat", "Base coat and top coat", "kit_semipermanente_jodsone_36_piezas"),
                    material("colors", "Gel rojo con glitter y gel blanco", "Red glitter gel and white gel", "painting_gel_biutee_12_colores"),
                    material("brushes", "Pincel liner, pincel fino y dotting tool", "Liner brush, fine brush and dotting tool", "pinceles_nail_art_sularpek"),
                    material("lamp", "Lámpara UV/LED", "UV/LED lamp", "lampara_uv_led_sunuv"),
                ],
                steps: buildSteps("navidad-mickey-navideno", [
                    [1, "Aplica una base roja uniforme y cura.", "Apply an even red base and cure.", "Gel rojo y lámpara", "Red gel and lamp"],
                    [2, "Cubre la base con una capa de glitter rojo y vuelve a curar.", "Cover the base with red glitter gel and cure again.", "Gel rojo con glitter y lámpara", "Red glitter gel and lamp"],
                    [3, "Marca con líneas blancas finas la posición de los adornos.", "Use fine white lines to mark the ornament positions.", "Pincel liner y gel blanco", "Liner brush and white gel"],
                    [4, "Empieza la silueta blanca con un óvalo en la parte inferior.", "Start the white silhouette with an oval near the lower edge.", "Pincel fino y gel blanco", "Fine brush and white gel"],
                    [5, "Completa la cabeza y añade dos orejas redondas.", "Complete the head and add two round ears.", "Pincel fino y dotting tool", "Fine brush and dotting tool"],
                    [6, "Dibuja el copo principal y los detalles ornamentales alrededor.", "Paint the main snowflake and ornamental details around it.", "Pincel liner extrafino", "Extra-fine liner brush"],
                    [7, "Añade los copos restantes, cura el diseño y sella.", "Add the remaining snowflakes, cure the design and seal.", "Pincel liner, top coat y lámpara", "Liner brush, top coat and lamp"],
                ], WORDPRESS_UPLOADS_DECEMBER, "webp"),
            },
            {
                id: "papa-noel",
                title: localized("Papá Noel", "Santa Claus"),
                cover: `${WORDPRESS_UPLOADS_DECEMBER}/navidad-papa-noel-6.webp`,
                filters: ["navidad"],
                materials: [
                    material("kit", "Base y top coat", "Base coat and top coat", "kit_semipermanente_jodsone_36_piezas"),
                    material("colors", "Gel rojo, rosa, nude, blanco y negro", "Red, pink, nude, white and black gel", "painting_gel_biutee_12_colores"),
                    material("brushes", "Pincel fino y dotting tool", "Fine brush and dotting tool", "pinceles_nail_art_sularpek"),
                    material("lamp", "Lámpara UV/LED", "UV/LED lamp", "lampara_uv_led_sunuv"),
                ],
                steps: buildSteps("navidad-papa-noel", [
                    [1, "Aplica una base roja o rosa intensa y cura.", "Apply a deep red or pink base and cure.", "Gel rojo y lámpara", "Red gel and lamp"],
                    [2, "Pinta una franja central nude para crear el rostro.", "Paint a nude central band to create the face.", "Pincel plano y gel nude", "Flat brush and nude gel"],
                    [3, "Marca la parte superior de la barba con una hilera de puntos blancos.", "Mark the top of the beard with a row of white dots.", "Dotting tool y gel blanco", "Dotting tool and white gel"],
                    [4, "Completa la barba y el borde blanco del gorro.", "Complete the beard and the white trim of the hat.", "Pincel fino y gel blanco", "Fine brush and white gel"],
                    [5, "Añade dos ojos negros pequeños y simétricos.", "Add two small symmetrical black eyes.", "Dotting tool y gel negro", "Dotting tool and black gel"],
                    [6, "Pinta la nariz rosa y los reflejos; cura y sella el diseño.", "Paint the pink nose and highlights, then cure and seal the design.", "Dotting tool, top coat y lámpara", "Dotting tool, top coat and lamp"],
                ], WORDPRESS_UPLOADS_DECEMBER, "webp"),
            },
            {
                id: "reno-navideno",
                title: localized("Reno navideño", "Christmas reindeer"),
                cover: `${WORDPRESS_UPLOADS_DECEMBER}/navidad-reno-navideno-4.webp`,
                filters: ["navidad"],
                materials: [
                    material("kit", "Base y top coat", "Base coat and top coat", "kit_semipermanente_jodsone_36_piezas"),
                    material("colors", "Gel nude, marrón, rojo, blanco y negro", "Nude, brown, red, white and black gel", "painting_gel_biutee_12_colores"),
                    material("brushes", "Pincel fino, pincel liner y dotting tool", "Fine brush, liner brush and dotting tool", "pinceles_nail_art_sularpek"),
                    material("lamp", "Lámpara UV/LED", "UV/LED lamp", "lampara_uv_led_sunuv"),
                ],
                steps: buildSteps("navidad-reno-navideno", [
                    [1, "Sobre la base nude, pinta una cabeza marrón redondeada en la punta.", "Over the nude base, paint a rounded brown head near the tip.", "Pincel fino y gel marrón", "Fine brush and brown gel"],
                    [2, "Añade las orejas y una nariz roja grande en el borde libre.", "Add the ears and a large red nose at the free edge.", "Pincel fino, dotting tool y gel rojo", "Fine brush, dotting tool and red gel"],
                    [3, "Dibuja las astas marrones y coloca dos círculos blancos para los ojos.", "Paint the brown antlers and add two white circles for the eyes.", "Pincel liner y dotting tool", "Liner brush and dotting tool"],
                    [4, "Completa las pupilas y añade puntos rojos decorativos; cura y sella.", "Complete the pupils and add decorative red dots, then cure and seal.", "Dotting tool, top coat y lámpara", "Dotting tool, top coat and lamp"],
                ], WORDPRESS_UPLOADS_DECEMBER, "webp"),
            },
        ],
    },
    {
        id: "halloween",
        title: localized("Halloween", "Halloween"),
        cover: `${WORDPRESS_UPLOADS_OCTOBER}/halloween-calabaza-animada-7.jpg`,
        designs: [
            {
                id: "calabaza-animada",
                title: localized("Calabaza animada", "Animated pumpkin"),
                cover: `${WORDPRESS_UPLOADS_OCTOBER}/halloween-calabaza-animada-7.jpg`,
                filters: ["halloween"],
                materials: [
                    material("kit", "Base y top coat", "Base coat and top coat", "kit_semipermanente_jodsone_36_piezas"),
                    material("colors", "Gel nude, naranja con glitter, blanco, negro y rosa", "Nude, orange glitter, white, black and pink gel", "painting_gel_biutee_12_colores"),
                    material("brushes", "Pincel liner, pincel fino y dotting tool", "Liner brush, fine detail brush and dotting tool", "pinceles_nail_art_sularpek"),
                    material("lamp", "Lámpara UV/LED", "UV/LED lamp", "lampara_uv_led_sunuv"),
                ],
                steps: buildSteps("halloween-calabaza-animada", [
                    [1, "Sobre la base nude, dibuja una punta naranja con dos curvas que se unan en el centro.", "Over the nude base, paint an orange tip with two curves meeting in the centre.", "Pincel fino y gel naranja", "Fine brush and orange gel"],
                    [2, "Cubre la forma naranja con una capa uniforme de glitter y cura.", "Cover the orange shape with an even layer of glitter, then cure.", "Gel naranja con glitter y lámpara", "Orange glitter gel and lamp"],
                    [3, "Perfila la calabaza en negro y traza dos líneas curvas desde el centro hasta la punta.", "Outline the pumpkin in black and paint two curved lines from the centre to the tip.", "Pincel liner y gel negro", "Liner brush and black gel"],
                    [4, "Añade un pequeño tallo negro inclinado en la parte superior de la calabaza.", "Add a small angled black stem at the top of the pumpkin.", "Pincel de detalle y gel negro", "Detail brush and black gel"],
                    [5, "Modela la silueta blanca del fantasma sobre la calabaza, dejando una curva para la cabeza.", "Paint the white ghost silhouette above the pumpkin, shaping a rounded head.", "Pincel fino y gel blanco", "Fine brush and white gel"],
                    [6, "Completa los brazos del fantasma y coloca dos ojos negros ovalados.", "Complete the ghost's arms and add two oval black eyes.", "Pincel fino, dotting tool y gel negro", "Fine brush, dotting tool and black gel"],
                    [7, "Dibuja la boca y las mejillas rosas; añade estrellas y puntos blancos, cura y sella.", "Paint the mouth and pink cheeks; add white stars and dots, cure and seal.", "Pincel liner, dotting tool y top coat", "Liner brush, dotting tool and top coat"],
                ], WORDPRESS_UPLOADS_OCTOBER),
            },
            {
                id: "murcielagos",
                title: localized("Murciélagos", "Bats"),
                cover: `${WORDPRESS_UPLOADS_OCTOBER}/halloween-murcielagos-4.jpg`,
                filters: ["halloween"],
                materials: [
                    material("kit", "Base y top coat", "Base coat and top coat", "kit_semipermanente_jodsone_36_piezas"),
                    material("colors", "Gel blanco y gel negro", "White gel and black gel", "gel_liner_aimeili_6_colores"),
                    material("brushes", "Pincel liner fino y dotting tool", "Fine liner brush and dotting tool", "pinceles_nail_art_sularpek"),
                    material("lamp", "Lámpara UV/LED", "UV/LED lamp", "lampara_uv_led_sunuv"),
                ],
                steps: buildSteps("halloween-murcielagos", [
                    [1, "Aplica y cura una base blanca; coloca dos puntos negros separados para los cuerpos.", "Apply and cure a white base; add two separate black dots for the bodies.", "Dotting tool y gel negro", "Dotting tool and black gel"],
                    [2, "Desde cada cuerpo, traza dos líneas curvas para marcar la apertura de las alas.", "From each body, draw two curved lines to mark the wingspan.", "Pincel liner fino", "Fine liner brush"],
                    [3, "Dibuja el borde dentado de las alas y añade dos orejas pequeñas a cada murciélago.", "Draw the scalloped wing edges and add two small ears to each bat.", "Pincel liner fino", "Fine liner brush"],
                    [4, "Rellena las siluetas en negro, corrige el contorno, cura y sella el diseño.", "Fill the silhouettes in black, refine the outline, cure and seal the design.", "Pincel fino, lámpara y top coat", "Fine brush, lamp and top coat"],
                ], WORDPRESS_UPLOADS_OCTOBER),
            },
            {
                id: "sangre",
                title: localized("Efecto sangre", "Blood effect"),
                cover: `${WORDPRESS_UPLOADS_OCTOBER}/halloween-sangre-6.jpg`,
                filters: ["halloween"],
                materials: [
                    material("kit", "Base y top coat", "Base coat and top coat", "kit_semipermanente_jodsone_36_piezas"),
                    material("colors", "Gel nude y gel rojo oscuro", "Nude gel and dark red gel", "painting_gel_biutee_12_colores"),
                    material("brushes", "Pincel liner y dotting tool", "Liner brush and dotting tool", "pinceles_nail_art_sularpek"),
                    material("lamp", "Lámpara UV/LED", "UV/LED lamp", "lampara_uv_led_sunuv"),
                ],
                steps: buildSteps("halloween-sangre", [
                    [1, "Prepara la uña y aplica una primera capa fina de gel nude.", "Prep the nail and apply the first thin coat of nude gel.", "Gel nude y pincel del esmalte", "Nude gel and polish brush"],
                    [2, "Aplica una segunda capa para igualar el color y cura por completo.", "Apply a second coat to even out the colour and cure fully.", "Gel nude y lámpara UV/LED", "Nude gel and UV/LED lamp"],
                    [3, "Coloca varias gotas de gel rojo a distintas alturas cerca del borde superior.", "Place several drops of red gel at different heights near the upper edge.", "Dotting tool y gel rojo", "Dotting tool and red gel"],
                    [4, "Une cada gota con el borde de la uña y rellena la franja superior para crear el goteo.", "Join each drop to the nail edge and fill the upper band to create the drip effect.", "Pincel liner y gel rojo", "Liner brush and red gel"],
                    [5, "Suaviza las uniones y refuerza las gotas para que tengan un volumen uniforme.", "Smooth the joins and reinforce the drops so they have even volume.", "Pincel fino", "Fine detail brush"],
                    [6, "Deja nivelar el gel, cura el diseño y sella toda la uña con top coat.", "Let the gel self-level, cure the design and seal the whole nail with top coat.", "Lámpara UV/LED y top coat", "UV/LED lamp and top coat"],
                ], WORDPRESS_UPLOADS_OCTOBER),
            },
            {
                id: "telarana",
                title: localized("Telaraña brillante", "Glitter spiderweb"),
                cover: `${WORDPRESS_UPLOADS_OCTOBER}/halloween-telarana-7.jpg`,
                filters: ["halloween"],
                materials: [
                    material("kit", "Base y top coat", "Base coat and top coat", "kit_semipermanente_jodsone_36_piezas"),
                    material("colors", "Gel nude y gel negro", "Nude gel and black gel", "painting_gel_biutee_12_colores"),
                    material("glitter", "Gel liner o glitter plateado fino", "Silver liner gel or fine silver glitter", "gel_liner_aimeili_6_colores"),
                    material("brushes", "Pincel liner extrafino", "Extra-fine liner brush", "pinceles_nail_art_sularpek"),
                    material("lamp", "Lámpara UV/LED", "UV/LED lamp", "lampara_uv_led_sunuv"),
                ],
                steps: buildSteps("halloween-telarana", [
                    [1, "Sobre la base nude, elige una esquina y traza tres líneas radiales largas.", "Over the nude base, choose one corner and draw three long radial lines.", "Pincel liner y gel negro", "Liner brush and black gel"],
                    [2, "Añade una cuarta guía hacia el lateral para completar la estructura de la telaraña.", "Add a fourth guide toward the side to complete the web structure.", "Pincel liner fino", "Fine liner brush"],
                    [3, "Une las primeras guías con arcos cortos y curvados cerca del punto de origen.", "Join the first guides with short curved arcs near the starting point.", "Pincel liner extrafino", "Extra-fine liner brush"],
                    [4, "Continúa los arcos hacia el centro manteniendo una separación regular.", "Continue the arcs toward the centre, keeping their spacing even.", "Pincel liner extrafino", "Extra-fine liner brush"],
                    [5, "Completa las uniones hasta el extremo derecho y el borde inferior.", "Complete the joins up to the right edge and lower border.", "Pincel liner extrafino", "Extra-fine liner brush"],
                    [6, "Repasa las líneas para igualar el grosor y corrige cualquier unión irregular.", "Go over the lines to even out their thickness and refine any uneven joins.", "Pincel liner y gel negro", "Liner brush and black gel"],
                    [7, "Cubre la telaraña con glitter plateado fino, cura y sella sin invadir la base nude.", "Cover the web with fine silver glitter, cure and seal without flooding the nude base.", "Glitter plateado, lámpara y top coat", "Silver glitter, lamp and top coat"],
                ], WORDPRESS_UPLOADS_OCTOBER),
            },
        ],
    },
    {
        id: "babyboomer",
        title: localized("Baby Boomer", "Baby Boomer"),
        cover: `${WORDPRESS_UPLOADS}/baby-boomer-8.jpg`,
        designs: [
            {
                id: "sencillas",
                title: localized("Sencillas", "Simple"),
                cover: `${WORDPRESS_UPLOADS}/baby-boomer-8.jpg`,
                materials: [
                    material("kit", "Base y top coat", "Base coat and top coat", "kit_semipermanente_jodsone_36_piezas"),
                    material("colors", "Esmaltes rosa translúcido y blanco lechoso", "Sheer pink and milky white polish", "set_baby_boomer_vishine"),
                    material("lamp", "Lámpara UV/LED", "UV/LED lamp", "lampara_uv_led_sunuv"),
                    material("files", "Lima fina o buffer", "Fine file or buffer", "set_limas_multigrano"),
                    material("brushes", "Pincel para degradado u ombré", "Gradient or ombré brush", "pinceles_nail_art_sularpek"),
                    material("wipes", "Toallitas sin pelusa y limpiador", "Lint-free wipes and cleanser", "cleaner_celulosas_nail"),
                ],
                steps: buildSteps("baby-boomer", [
                    [1, "Da forma a la uña y elimina el brillo de la superficie con movimientos suaves.", "Shape the nail and gently remove the surface shine.", "Lima fina o buffer", "Fine file or buffer"],
                    [2, "Aplica una capa fina de base transparente sin tocar la cutícula y cura.", "Apply a thin clear base coat without touching the cuticle, then cure.", "Pincel del esmalte y lámpara UV/LED", "Polish brush and UV/LED lamp"],
                    [3, "Extiende el tono rosa lechoso desde la cutícula hacia el centro, dejando la punta más ligera.", "Brush the milky pink shade from the cuticle toward the centre, keeping the tip lighter.", "Esmalte rosa translúcido y pincel", "Sheer pink polish and brush"],
                    [4, "Deposita blanco lechoso en el borde libre, concentrando el color en la punta.", "Apply milky white to the free edge, concentrating the colour at the tip.", "Esmalte blanco lechoso y pincel", "Milky white polish and brush"],
                    [5, "Difumina la unión entre el blanco y el rosa con toques cortos hacia el centro.", "Blend the white into the pink with short strokes toward the centre.", "Pincel degradado u ombré", "Gradient or ombré brush"],
                    [6, "Cura el degradado y comprueba que la transición sea suave; repite una capa fina si necesita cobertura.", "Cure the gradient and check that the transition is smooth; add one thin coat if more coverage is needed.", "Lámpara UV/LED", "UV/LED lamp"],
                    [7, "Perfecciona los laterales y el borde libre para recuperar una forma limpia y uniforme.", "Refine the sidewalls and free edge to restore a clean, even shape.", "Lima fina", "Fine nail file"],
                    [8, "Sella toda la uña y el borde libre para aportar brillo y proteger el degradado.", "Seal the whole nail and free edge to add shine and protect the gradient.", "Top coat y pincel", "Top coat and brush"],
                ]),
            },
        ],
    },
    {
        id: "flores",
        title: localized("Flores", "Flowers"),
        cover: `${WORDPRESS_UPLOADS}/flores-margarita-6.jpg`,
        designs: [
            {
                id: "margarita",
                title: localized("Margarita", "Daisy"),
                cover: `${WORDPRESS_UPLOADS}/flores-margarita-6.jpg`,
                materials: [
                    material("kit", "Base y top coat", "Base coat and top coat", "kit_semipermanente_jodsone_36_piezas"),
                    material("colors", "Gel blanco y gel amarillo", "White gel and yellow gel", "painting_gel_biutee_12_colores"),
                    material("brushes", "Pincel liner, pincel de detalle y dotting tool", "Liner brush, detail brush, and dotting tool", "pinceles_nail_art_sularpek"),
                    material("lamp", "Lámpara UV/LED", "UV/LED lamp", "lampara_uv_led_sunuv"),
                ],
                steps: buildSteps("flores-margarita", [
                    [1, "Marca cuatro líneas finas en forma de cruz para repartir los primeros pétalos.", "Paint four fine guide lines in a cross to space the first petals.", "Pincel liner fino y gel blanco", "Fine liner brush and white gel"],
                    [2, "Añade cuatro líneas diagonales para completar ocho guías alrededor del centro.", "Add four diagonal lines to create eight evenly spaced guides around the centre.", "Pincel liner fino", "Fine liner brush"],
                    [3, "Deposita una gota de gel blanco en el extremo exterior de cada guía.", "Place a drop of white gel at the outer end of every guide.", "Punzón o dotting tool", "Dotting tool"],
                    [4, "Arrastra una de las gotas hacia el centro para convertirla en un pétalo alargado.", "Drag one drop toward the centre to turn it into an elongated petal.", "Pincel fino de detalle", "Fine detail brush"],
                    [5, "Repite el arrastre en las ocho gotas procurando que todos los pétalos terminen en el mismo centro.", "Repeat on all eight drops, making every petal meet at the same centre point.", "Pincel fino de detalle", "Fine detail brush"],
                    [6, "Coloca un punto amarillo en el centro, cura el diseño y séllalo.", "Add a yellow dot in the centre, cure the design and seal it.", "Dotting tool, gel amarillo y top coat", "Dotting tool, yellow gel and top coat"],
                ]),
            },
            {
                id: "relieve",
                title: localized("Flores en relieve", "Embossed flowers"),
                cover: `${WORDPRESS_UPLOADS}/relieve-6.jpg`,
                materials: [
                    material("kit", "Base y top coat", "Base coat and top coat", "kit_semipermanente_jodsone_36_piezas"),
                    material("pearly-gel", "Gel rosa nacarado", "Pearly pink gel", "gel_nacarado_rosalind_6_colores"),
                    material("3d-gel", "Gel 3D para modelar", "3D sculpting gel", "gel_3d_sularpek"),
                    material("silicone-brush", "Pincel de silicona o pincel para gel 3D", "Silicone tool or 3D gel brush", "pinceles_silicona_hanyousheng"),
                    material("brushes", "Pincel fino, espátula y dotting tool", "Fine brush, spatula, and dotting tool", "pinceles_nail_art_sularpek"),
                    material("strass", "Microperlas doradas y lápiz de cera", "Gold microbeads and wax pencil", "strass_beadsland_dorado"),
                    material("gem-glue", "Gel adhesivo para gemas", "Gem adhesive gel", "pegamento_strass_makartt"),
                    material("lamp", "Lámpara UV/LED", "UV/LED lamp", "lampara_uv_led_sunuv"),
                ],
                steps: buildSteps("relieve", [
                    [1, "Coloca cinco perlas iguales de gel 3D formando un círculo y dejando libre el centro.", "Place five equal beads of 3D gel in a circle, leaving the centre clear.", "Gel 3D y espátula o dotting tool", "3D gel and spatula or dotting tool"],
                    [2, "Presiona y estira la primera perla desde el centro hacia fuera para formar un pétalo con relieve.", "Press and pull the first bead outward from the centre to shape a raised petal.", "Pincel de silicona o pincel para gel 3D", "Silicone tool or 3D gel brush"],
                    [4, "Modela las cuatro perlas restantes y marca una hendidura central en cada pétalo.", "Shape the remaining four beads and press a centre groove into every petal.", "Pincel de silicona o pincel para gel 3D", "Silicone tool or 3D gel brush"],
                    [5, "Añade un toque rosa nacarado dentro de cada pétalo para dar profundidad.", "Add a pearly pink accent inside every petal to create depth.", "Pincel fino y gel nacarado", "Fine brush and pearly gel"],
                    [6, "Fija tres microperlas doradas en el centro, cura y sella solo alrededor para conservar el relieve.", "Fix three gold microbeads in the centre, cure, and seal only around them to preserve the texture.", "Lápiz de cera, gel para gemas y lámpara", "Wax pencil, gem gel and lamp"],
                ]),
            },
        ],
    },
    {
        id: "lazos",
        title: localized("Lazos", "Bows"),
        cover: `${WORDPRESS_UPLOADS}/lazos-relleno-3.jpg`,
        designs: [
            {
                id: "oscuro",
                title: localized("Lazo oscuro", "Dark bow"),
                cover: `${WORDPRESS_UPLOADS}/lazos-oscuro-4.jpg`,
                materials: [
                    material("kit", "Base y top coat", "Base coat and top coat", "kit_semipermanente_jodsone_36_piezas"),
                    material("gels", "Gel negro y dorado para luces y sombras", "Black and gold gel for highlights and shadows", "gel_liner_aimeili_6_colores"),
                    material("brushes", "Pincel liner, pincel fino y dotting tool", "Liner brush, fine brush, and dotting tool", "pinceles_nail_art_sularpek"),
                    material("lamp", "Lámpara UV/LED", "UV/LED lamp", "lampara_uv_led_sunuv"),
                ],
                steps: buildSteps("lazos-oscuro", [
                    [6, "Marca el centro del lazo y cuatro puntos exteriores para mantener la composición simétrica.", "Mark the bow centre and four outer points to keep the design symmetrical.", "Dotting tool y gel negro", "Dotting tool and black gel"],
                    [2, "Une los puntos con líneas curvas para dibujar el contorno de las dos lazadas superiores.", "Join the dots with curved lines to outline the two upper loops.", "Pincel liner fino", "Fine liner brush"],
                    [3, "Rellena las lazadas en negro y dibuja las dos cintas largas desde el centro hacia la punta.", "Fill the loops in black and paint the two long tails from the centre toward the tip.", "Pincel fino y gel negro", "Fine brush and black gel"],
                    [5, "Cubre la silueta del lazo con una capa uniforme de gel dorado y cura.", "Cover the bow shape with an even layer of gold gel, then cure.", "Pincel fino y gel dorado", "Fine brush and gold gel"],
                    [1, "Añade los detalles interiores negros, refuerza el centro y sella el diseño completo.", "Add the black inner details, reinforce the centre and seal the complete design.", "Pincel liner, dotting tool y top coat", "Liner brush, dotting tool and top coat"],
                    [4, "Traza líneas finas más oscuras sobre el dorado para marcar los pliegues y el volumen.", "Paint fine darker lines over the gold to define folds and volume.", "Pincel liner y gel oscuro", "Liner brush and dark gel"],
                ]),
            },
            {
                id: "relleno",
                title: localized("Lazo relleno", "Filled bow"),
                cover: `${WORDPRESS_UPLOADS}/lazos-relleno-3.jpg`,
                materials: [
                    material("kit", "Base y top coat", "Base coat and top coat", "kit_semipermanente_jodsone_36_piezas"),
                    material("gels", "Gel rojo, negro y blanco para crear luces y sombras", "Red, black, and white gel for highlights and shadows", "painting_gel_biutee_12_colores"),
                    material("brushes", "Pincel liner y pincel fino de detalle", "Liner brush and fine detail brush", "pinceles_nail_art_sularpek"),
                    material("lamp", "Lámpara UV/LED", "UV/LED lamp", "lampara_uv_led_sunuv"),
                ],
                steps: buildSteps("lazos-relleno", [
                    [1, "Dibuja el centro y el contorno de las dos lazadas superiores con líneas finas.", "Draw the centre and outline the two upper loops with fine lines.", "Pincel liner y gel rojo", "Liner brush and red gel"],
                    [2, "Añade una curva interior debajo de cada lazada para definir el pliegue inferior.", "Add an inner curve beneath each loop to define its lower fold.", "Pincel liner fino", "Fine liner brush"],
                    [5, "Desde el centro, dibuja las dos cintas largas y afina sus extremos hacia la punta.", "Draw the two long tails from the centre and taper their ends toward the tip.", "Pincel liner fino", "Fine liner brush"],
                    [4, "Rellena todo el lazo con rojo procurando conservar un contorno limpio.", "Fill the entire bow with red while keeping a clean outline.", "Pincel fino y gel rojo", "Fine brush and red gel"],
                    [6, "Añade sombras rojas más profundas en los bordes interiores para crear volumen.", "Add deeper red shading along the inner edges to create volume.", "Pincel de detalle y gel rojo oscuro", "Detail brush and dark red gel"],
                    [3, "Dibuja reflejos blancos en lazadas, centro y cintas; cura y sella el resultado.", "Paint white highlights on the loops, centre and tails; cure and seal the result.", "Pincel liner ultrafino, gel blanco y top coat", "Ultra-fine liner, white gel and top coat"],
                ]),
            },
        ],
    },
    {
        id: "francesas",
        title: localized("Francesas", "French manicures"),
        cover: `${WORDPRESS_UPLOADS}/francesas-cuadradas-4.jpg`,
        designs: [
            {
                id: "cuadradas",
                title: localized("Francesas cuadradas", "Square French manicure"),
                cover: `${WORDPRESS_UPLOADS}/francesas-cuadradas-4.jpg`,
                materials: [
                    material("kit", "Base y top coat", "Base coat and top coat", "kit_semipermanente_jodsone_36_piezas"),
                    material("white-gel", "Gel blanco", "White gel", "gel_liner_aimeili_6_colores"),
                    material("files", "Lima para dar forma cuadrada", "File for shaping a square nail", "set_limas_multigrano"),
                    material("brushes", "Pincel liner y pincel plano fino", "Liner brush and small flat brush", "pinceles_nail_art_sularpek"),
                    material("lamp", "Lámpara UV/LED", "UV/LED lamp", "lampara_uv_led_sunuv"),
                ],
                steps: buildSteps("francesas-cuadradas", [
                    [1, "Traza una línea horizontal fina a la altura donde quieres que empiece la punta francesa.", "Paint a thin horizontal line where you want the French tip to begin.", "Pincel liner y gel blanco", "Liner brush and white gel"],
                    [2, "Dibuja una diagonal desde un lateral de la uña hasta cruzar la línea guía.", "Draw a diagonal from one side of the nail across the guide line.", "Pincel liner fino", "Fine liner brush"],
                    [3, "Repite la diagonal desde el lado contrario para formar una V simétrica.", "Repeat the diagonal from the opposite side to form a symmetrical V.", "Pincel liner fino", "Fine liner brush"],
                    [4, "Rellena de blanco el exterior de la V, corrige los bordes, cura y sella.", "Fill the area outside the V in white, refine the edges, cure and seal.", "Pincel plano fino, gel blanco y top coat", "Small flat brush, white gel and top coat"],
                ]),
            },
        ],
    },
];

const guideCopy = {
    es: {
        navGuides: "Guías",
        guidesTitle: "Guías paso a paso",
        guidesBadge: "APRENDE Y CREA",
        chooseCategory: "Elige una categoría",
        noFilteredGuides: "Todavía no hay tutoriales en este filtro.",
        designsTitle: "Diseños",
        design: "diseño",
        designs: "diseños",
        step: "Paso",
        steps: "pasos",
        whatToDo: "Qué hacer",
        tool: "Herramienta o material",
        materialsTitle: "Qué necesitas",
        materialsIntro: "Prepara estos materiales antes de empezar.",
        materialsShort: "Materiales",
        startGuide: "Empezar guía",
        viewProduct: "Ver en Amazon",
        affiliateProduct: "Producto recomendado",
        affiliateDisclosure: "En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables. No necesitas comprar nada para seguir esta guía.",
        openProductError: "No se pudo abrir el producto.",
        previous: "Anterior",
        next: "Siguiente",
        finish: "Terminar",
        watchAd: "Ver anuncio",
        unlocked: "Desbloqueada",
        unlockTitle: "Desbloquear guía",
        unlockMessage: "Mira un anuncio completo para desbloquear «%{guide}» durante 24 horas.",
        rewardAccess: "Acceso durante 24 horas",
        close: "Cerrar",
        adNotReadyTitle: "El anuncio se está preparando",
        adNotReadyMessage: "Espera unos segundos y vuelve a tocar la guía.",
        adUnavailableTitle: "Anuncio no disponible",
        adUnavailableMessage: "Esta guía necesita un anuncio recompensado, pero todavía no está configurado.",
        adErrorTitle: "No se pudo mostrar el anuncio",
        adErrorMessage: "Comprueba tu conexión e inténtalo de nuevo.",
    },
    en: {
        navGuides: "Guides",
        guidesTitle: "Step-by-step guides",
        guidesBadge: "LEARN AND CREATE",
        chooseCategory: "Choose a category",
        noFilteredGuides: "There are no tutorials in this filter yet.",
        designsTitle: "Designs",
        design: "design",
        designs: "designs",
        step: "Step",
        steps: "steps",
        whatToDo: "What to do",
        tool: "Tool or material",
        materialsTitle: "What you need",
        materialsIntro: "Get these materials ready before you begin.",
        materialsShort: "Materials",
        startGuide: "Start guide",
        viewProduct: "View on Amazon",
        affiliateProduct: "Recommended product",
        affiliateDisclosure: "As an Amazon Associate I earn from qualifying purchases. You do not need to buy anything to follow this guide.",
        openProductError: "The product could not be opened.",
        previous: "Previous",
        next: "Next",
        finish: "Finish",
        watchAd: "Watch ad",
        unlocked: "Unlocked",
        unlockTitle: "Unlock guide",
        unlockMessage: "Watch one complete ad to unlock “%{guide}” for 24 hours.",
        rewardAccess: "24-hour access",
        close: "Close",
        adNotReadyTitle: "The ad is getting ready",
        adNotReadyMessage: "Wait a few seconds and tap the guide again.",
        adUnavailableTitle: "Ad unavailable",
        adUnavailableMessage: "This guide requires a rewarded ad, but it has not been configured yet.",
        adErrorTitle: "The ad could not be shown",
        adErrorMessage: "Check your connection and try again.",
    },
};

export function getGuideCopy(locale) {
    return String(locale || "es").toLowerCase().startsWith("es")
        ? guideCopy.es
        : guideCopy.en;
}

export function getGuideLabel(value, locale) {
    return value?.[String(locale || "es").toLowerCase().startsWith("es") ? "es" : "en"]
        || value?.es
        || "";
}

export function getGuideCategory(categoryId) {
    return guideCategories.find((category) => category.id === categoryId);
}

export function guideMatchesFilter(design, filterId) {
    return !filterId
        || filterId === "all"
        || (Array.isArray(design?.filters) && design.filters.includes(filterId));
}

export function getGuideDesign(categoryId, designId) {
    return getGuideCategory(categoryId)?.designs.find((design) => design.id === designId);
}
