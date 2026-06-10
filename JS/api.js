const MY_PRODUCTS_DATA = [
    { id: 1, title: "Bomber Jacket EU Edition", price: 42000, description: "Official JPEGMAFIA European Edition Bomber Jacket. Premium quality heavy outerwear.", image: "img/bomber.png", category: "outerwear" },
    { id: 2, title: "Veteran ID Hoodie (Black)", price: 35000, description: "Classic black hoodie featuring the iconic Veteran ID chest graphics.", image: "img/vethd.png", category: "sweaters" },
    { id: 3, title: "Veteran ID Hoodie (Creme)", price: 35000, description: "Premium creme-colored heavy hoodie with custom Veteran ID details.", image: "img/vethdcreme.png", category: "sweaters" },
    { id: 4, title: "Ghost Pop Hoodie", price: 32300, description: "Limited edition Ghost Pop graphics printed on a comfortable grey hoodie.", image: "img/gphd.png", category: "sweaters" },
    { id: 5, title: "Veteran Cassette Tape: Directors Cut", price: 9700, description: "Collector's edition cassette tape of Veteran: Director's Cut album.", image: "img/cassete(1).png", category: "music" },
    { id: 6, title: "1539 N. Calvert 7\" Vinyl", price: 15100, description: "Exclusive 7-inch vinyl release featuring 1539 N. Calvert tracks.", image: "img/vinyl7.png", category: "music" },
    { id: 7, title: "Generation Y Vinyl", price: 16200, description: "Full-length Generation Y album pressed on high-fidelity vinyl.", image: "img/vinyl.png", category: "music" },
    { id: 8, title: "Generation Y Cassette Tape", price: 9700, description: "Limited tape edition of the Generation Y release.", image: "img/gentape.png", category: "music" },
    { id: 9, title: "Ghost Pop Sweatpants (Black)", price: 29600, description: "Heavyweight black sweatpants with custom Ghost Pop printing.", image: "img/sweatblack.png", category: "bottoms" },
    { id: 10, title: "Ghost Pop Sweatpants (Grey)", price: 29600, description: "Comfortable grey sweatpants featuring the premium Ghost Pop artwork.", image: "img/sweatgray.png", category: "bottoms" },
    { id: 11, title: "The 2nd Amendment Trucker Hat", price: 24200, description: "High-profile trucker hat with custom 2nd Amendment embroidery.", image: "img/FREAKHAT.png", category: "hats" },
    { id: 12, title: "NPC Hat", price: 24200, description: "Minimalist black cap with detailed NPC embroidery.", image: "img/NPCHAT.png", category: "hats" },
    { id: 13, title: "MERSA Hat", price: 24200, description: "Exclusive merchandise cap featuring the MERSA logo design.", image: "img/MAKEHAT.png", category: "hats" },
    { id: 14, title: "Ghost Pop Hat", price: 10800, description: "Lightweight dad hat with clean Ghost Pop styling.", image: "img/GPHAT.png", category: "hats" },
    { id: 15, title: "PS Bucket Hat", price: 16200, description: "Retro style street bucket hat with custom branding.", image: "img/BUCKETHAT.png", category: "hats" },
    { id: 16, title: "JP Cursor Logo Stickers (White)", price: 1100, description: "Die-cut white vinyl stickers featuring the iconic JP Cursor logo.", image: "img/cursor.png", category: "accessories" },
    { id: 17, title: "JP Cursor Logo Sticker (Red)", price: 1100, description: "Vibrant red variant of the signature JP Cursor logo sticker.", image: "img/stickerrrr.png", category: "accessories" },
    { id: 18, title: "Veteran Commemorative Dog Tag", price: 10800, description: "Engraved metal commemorative dog tag from the Veteran era.", image: "img/vetneck.png", category: "accessories" },
    { id: 19, title: "JPEG Merch Tote", price: 10800, description: "Durable canvas tote bag with spacious storage and clean JPEG print.", image: "img/ba.png", category: "accessories" },
    { id: 20, title: "JPG Socks", price: 10800, description: "Comfortable white athletic socks with custom knitted JPG logos.", image: "img/sowhite.png", category: "accessories" },
    { id: 21, title: "JPG Socks - Red", price: 10800, description: "Bold red custom graphic socks with premium knit construction.", image: "img/sored.jpg", category: "accessories" },
    { id: 22, title: "The 2nd Amendment Sticker", price: 2700, description: "Large weather-resistant collectible sticker.", image: "img/stifreak.png", category: "accessories" },
    { id: 23, title: "Redacted Tee", price: 24200, description: "Premium black cotton t-shirt with screen-printed Redacted art.", image: "img/redactblack.png", category: "tees" },
    { id: 24, title: "Veteran ID Tee (Black)", price: 21600, description: "Heavyweight regular-fit tee with custom Veteran graphics.", image: "img/vetblack.png", category: "tees" },
    { id: 25, title: "Veteran ID Tee (Beige)", price: 21600, description: "Stylish beige earth-tone cotton tee featuring custom branding.", image: "img/vethack.png", category: "tees" },
    { id: 26, title: "Veteran ID Baby Tee (Black)", price: 24200, description: "Form-fitting custom knit baby tee for the ultimate merch collection.", image: "img/vetbaby.webp", category: "tees" },
    { id: 27, title: "Ghost Pop Collage Tee", price: 16200, description: "Artistic full collage print t-shirt from the Ghost Pop collection.", image: "img/ghosttshirt.png", category: "tees" },
    { id: 28, title: "Ghost Pop Logo Tee", price: 17300, description: "Classic fit black cotton tee with minimalist logo treatment.", image: "img/gpblack.png", category: "tees" },
    { id: 29, title: "Ghost Pop Logo Tee (White)", price: 17300, description: "Clean white graphic t-shirt with premium screen-printed detailing.", image: "img/gphwhite.png", category: "tees" },
    
    { 
        id: 30, 
        title: "Supreme Leader Plushie Keychain", 
        price: 17500, 
        description: `This item is a PRE-ORDER and is ESTIMATED to begin shipping in 6-8 WEEKS.

If ordered with another item or a pre-sale, items will ship together once all have arrived

ALL SALES ARE FINAL.

MADE IN THE USA.`, 
        image: "img/plush_sup.png", 
        category: "accessories" 
    },

        { 
        id: 31, 
        title: "JP Crest Sweatpants Vintage Black", 
        price: 34600, 
        description: `This item is a PRE-ORDER and is ESTIMATED to begin shipping in 6-8 WEEKS.

If ordered with another item or a pre-sale, items will ship together once all have arrived

ALL SALES ARE FINAL.

MADE IN THE USA.`, 
        image: "img/crest_sweats.png", 
        category: "bottoms" 
    },

            { 
        id: 32, 
        title: "Red Dot Hoodie Black", 
        price: 35100, 
        description: `This item is a PRE-ORDER and is ESTIMATED to begin shipping in 6-8 WEEKS.

If ordered with another item or a pre-sale, items will ship together once all have arrived

ALL SALES ARE FINAL.

MADE IN THE USA.`, 
        image: "img/red-dot-ho.png", 
        category: "outerwear" 
    },
];

const ApiService = {
    async getProducts() {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(MY_PRODUCTS_DATA);
            }, 300); 
        });
    },
    async getProductById(id) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const product = MY_PRODUCTS_DATA.find(p => p.id === parseInt(id));
                resolve(product || null);
            }, 150);
        });
    }
};