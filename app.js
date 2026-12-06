/* ==========================================================================
   Butter Boutique — Interactive Ordering, Cart & Custom Inquiry Logic
   ========================================================================== */

(() => {
  'use strict';

  // Store WhatsApp Number (Colombo Flagship Concierge)
  const STORE_WHATSAPP = '94775551890';
  const STORAGE_KEY = 'butter_boutique_cart_v1';

  // Category display names
  const CATEGORY_LABELS = {
    'signature-cakes': 'Signature Cakes',
    'cheesecakes': 'Cheesecakes',
    'pastries-bakes': 'Tarts, Brownies & Bakes',
    'seasonal-food': 'Seasonal Treats ✨',
    'festive-drinks': 'Christmas Drinks 🎄',
    'coffee-beverages': 'Coffee & Matcha',
  };

  // Highlighted Authentic Butter Boutique Items (Exact Published LKR Prices — No Invented Combos)
  const OFFERS = {
    'highlight-tres-leches': {
      id: 'bb-tres-leches',
      name: 'Tres Leches',
      variant: 'Cake Slice',
      price: 1750,
      image: 'assets/images/menu/tres-leches.jpg',
    },
    'highlight-pistachio-can': {
      id: 'bb-cake-cans',
      name: 'Signature Cake Cans',
      variant: 'Pistachio Mousse',
      price: 2200,
      image: 'assets/images/menu/signature-cake-cans.jpg',
    },
  };

  // 100% Authentic Butter Boutique Complete Menu — Official Cake Collection, Seasonal Food Collection,
  // Sip the Christmas Magic & Rosmead Beverage Bar (Exact Published LKR Prices & Real Studio Photos)
  const MENU_ITEMS = [
    // =========================================================================
    // 1. SIGNATURE CAKES (24 Official Items from The Cake Collection)
    // =========================================================================
    {
      id: 'bb-tres-leches',
      category: 'signature-cakes',
      name: 'Tres Leches',
      description: 'Butter Boutique’s iconic airy sponge cake soaked in three rich milks and finished with clouds of light whipped cream.',
      image: 'assets/images/menu/tres-leches.jpg',
      tags: [
        { label: '#1 Signature', style: 'rose' },
        { label: 'Slice & Full', style: 'primary' },
      ],
      variants: [
        { label: 'Cake Slice', price: 1750 },
        { label: 'Full Cake', price: 20000 },
      ],
    },
    {
      id: 'bb-coffee-tres-leches',
      category: 'signature-cakes',
      name: 'Coffee Tres Leches',
      description: 'Our beloved three-milk sponge infused with aromatic brewed espresso and topped with delicate cocoa-dusted cream.',
      image: 'assets/images/menu/coffee-tres-leches.jpg',
      tags: [
        { label: 'Espresso Infused', style: 'rose' },
        { label: 'Slice & Full', style: 'primary' },
      ],
      variants: [
        { label: 'Slice', price: 1850 },
        { label: 'Full Cake', price: 22000 },
      ],
    },
    {
      id: 'bb-double-choco-fudge',
      category: 'signature-cakes',
      name: 'Double Chocolate Fudge Cake',
      description: 'Rich double-layer cocoa sponge coated in smooth, decadent dark chocolate fudge frosting.',
      image: 'assets/images/menu/double-chocolate-fudge-cake.jpg',
      tags: [
        { label: 'Bestseller', style: 'rose' },
        { label: 'Double Fudge', style: 'primary' },
      ],
      variants: [
        { label: 'Cake Slice', price: 1550 },
        { label: 'Full Cake', price: 15000 },
      ],
    },
    {
      id: 'bb-nutella-choco-cake',
      category: 'signature-cakes',
      name: 'Nutella Chocolate Cake',
      description: 'Plush chocolate layers filled with velvety hazelnut Nutella cream and crowned with a glossy ganache drip.',
      image: 'assets/images/menu/nutella-chocolate-cake.jpg',
      tags: [
        { label: 'Real Nutella', style: 'rose' },
        { label: 'Crowd Favorite', style: 'primary' },
      ],
      variants: [
        { label: 'Cake Slice', price: 1700 },
        { label: 'Full Cake', price: 20000 },
      ],
    },
    {
      id: 'bb-divine-choco-cake',
      category: 'signature-cakes',
      name: 'Divine Chocolate Cake',
      description: 'Classic rich chocolate celebration cake cloaked in silky dark chocolate ganache (Whole Cake order).',
      image: 'assets/images/menu/divine-chocolate-cake.jpg',
      tags: [
        { label: 'Whole Cake', style: 'primary' },
        { label: 'Rich Cocoa', style: 'subtle' },
      ],
      variants: [
        { label: 'Full Cake', price: 10500 },
      ],
    },
    {
      id: 'bb-choco-mousse-raspberry',
      category: 'signature-cakes',
      name: 'Chocolate Mousse & Raspberry Cake',
      description: 'Velvety dark chocolate cake layered with airy chocolate mousse and vibrant tart raspberry compote.',
      image: 'assets/images/menu/chocolate-mousse-raspberry-cake.jpg',
      tags: [
        { label: 'House Favorite', style: 'rose' },
        { label: 'Fresh Berry', style: 'subtle' },
      ],
      variants: [
        { label: 'Cake Slice', price: 1600 },
        { label: 'Full Cake', price: 22000 },
      ],
    },
    {
      id: 'bb-dark-choco-salted',
      category: 'signature-cakes',
      name: 'Dark Chocolate Salted Cake',
      description: 'Deep dark chocolate sponge layered with house-made salted caramel ganache and finished with caramel ribbons.',
      image: 'assets/images/menu/dark-chocolate-salted-cake.jpg',
      tags: [
        { label: 'Salted Caramel', style: 'primary' },
        { label: 'Dark Cocoa', style: 'subtle' },
      ],
      variants: [
        { label: 'Slice', price: 1600 },
        { label: 'Full Cake', price: 18500 },
      ],
    },
    {
      id: 'bb-black-forest',
      category: 'signature-cakes',
      name: 'Black Forest Cake',
      description: 'Moist chocolate sponge layered with freshly whipped cream, juicy dark cherries, chocolate shavings, and maraschino cherries.',
      image: 'assets/images/menu/black-forest-cake.jpg',
      tags: [
        { label: 'Classic', style: 'primary' },
        { label: 'Dark Cherries', style: 'subtle' },
      ],
      variants: [
        { label: 'Slice', price: 1650 },
        { label: 'Full Cake', price: 19000 },
      ],
    },
    {
      id: 'bb-pistachio-white-choco',
      category: 'signature-cakes',
      name: 'Pistachio White Chocolate Cake',
      description: 'Tender vanilla-pistachio sponge layered with crushed roasted pistachios and smooth white chocolate cream.',
      image: 'assets/images/menu/pistachio-white-chocolate-cake.jpg',
      tags: [
        { label: 'Signature', style: 'rose' },
        { label: 'Roasted Pistachio', style: 'subtle' },
      ],
      variants: [
        { label: 'Cake Slice', price: 1650 },
        { label: 'Full Cake', price: 19500 },
      ],
    },
    {
      id: 'bb-biscoff-vanilla',
      category: 'signature-cakes',
      name: 'Biscoff Vanilla Cake',
      description: 'Fluffy vanilla sponge layered with spiced Lotus Biscoff cookie buttercream and finished with crisp Biscoff biscuits.',
      image: 'assets/images/menu/biscoff-vanilla-cake.jpg',
      tags: [
        { label: 'Lotus Biscoff', style: 'rose' },
        { label: 'Bestseller', style: 'primary' },
      ],
      variants: [
        { label: 'Cake Slice', price: 1650 },
        { label: 'Full Cake', price: 19000 },
      ],
    },
    {
      id: 'bb-biscoff-chocolate',
      category: 'signature-cakes',
      name: 'Biscoff Chocolate Cake',
      description: 'Decadent dark chocolate layers paired with creamy caramelized Lotus Biscoff frosting and spiced cookie drizzle.',
      image: 'assets/images/menu/biscoff-chocolate-cake.jpg',
      tags: [
        { label: 'Lotus Biscoff', style: 'rose' },
        { label: 'Rich Cocoa', style: 'subtle' },
      ],
      variants: [
        { label: 'Slice', price: 1650 },
        { label: 'Full Cake', price: 19000 },
      ],
    },
    {
      id: 'bb-red-velvet',
      category: 'signature-cakes',
      name: 'Red Velvet Cake',
      description: 'Velvety crimson cocoa sponge layered with Butter Boutique’s tangy-sweet signature cream cheese frosting.',
      image: 'assets/images/menu/red-velvet-cake.jpg',
      tags: [
        { label: 'House Classic', style: 'rose' },
        { label: 'Cream Cheese', style: 'subtle' },
      ],
      variants: [
        { label: 'Cake Slice', price: 1650 },
        { label: 'Full Cake', price: 19000 },
      ],
    },
    {
      id: 'bb-oreo-cake',
      category: 'signature-cakes',
      name: 'Oreo Cake',
      description: 'Rich chocolate cake filled with chunky Oreo cookies-and-cream frosting and finished with a dark chocolate drip.',
      image: 'assets/images/menu/oreo-cake.jpg',
      tags: [
        { label: 'Cookies & Cream', style: 'primary' },
        { label: 'Crowd Favorite', style: 'subtle' },
      ],
      variants: [
        { label: 'Cake Slice', price: 1700 },
        { label: 'Full Cake', price: 20000 },
      ],
    },
    {
      id: 'bb-blueberry-white-choco',
      category: 'signature-cakes',
      name: 'Blueberry White Chocolate Cake',
      description: 'Buttery vanilla layers swirled with whole-berry blueberry compote and silky white chocolate buttercream.',
      image: 'assets/images/menu/blueberry-white-chocolate-cake.jpg',
      tags: [
        { label: 'White Chocolate', style: 'primary' },
        { label: 'Whole Berries', style: 'subtle' },
      ],
      variants: [
        { label: 'Cake Slice', price: 1600 },
        { label: 'Full Cake', price: 18500 },
      ],
    },
    {
      id: 'bb-peanut-butter-caramel',
      category: 'signature-cakes',
      name: 'Peanut Butter Caramel Cake',
      description: 'Moist chocolate cake filled with creamy roasted peanut butter, golden caramel, and crunchy peanut toppings.',
      image: 'assets/images/menu/peanut-butter-caramel-cake.jpg',
      tags: [
        { label: 'Sweet & Nutty', style: 'primary' },
        { label: 'Caramel', style: 'subtle' },
      ],
      variants: [
        { label: 'Cake Slice', price: 1600 },
        { label: 'Full Cake', price: 18500 },
      ],
    },
    {
      id: 'bb-choco-chip-cookie-cake',
      category: 'signature-cakes',
      name: 'Chocolate Chip Cookie Cake',
      description: 'Vanilla chocolate-chip sponge layered with cookie dough cream, glossy chocolate drip, and crisp cookies on top.',
      image: 'assets/images/menu/chocolate-chip-cookie-cake.jpg',
      tags: [
        { label: 'Cookie Loaded', style: 'primary' },
        { label: 'Family Favorite', style: 'subtle' },
      ],
      variants: [
        { label: 'Cake Slice', price: 1600 },
        { label: 'Full Cake', price: 18500 },
      ],
    },
    {
      id: 'bb-salted-caramel-vanilla',
      category: 'signature-cakes',
      name: 'Salted Caramel Vanilla Cake',
      description: 'Soft golden vanilla layers paired with luscious house-cooked salted caramel and silky vanilla buttercream.',
      image: 'assets/images/menu/salted-caramel-vanilla-cake.jpg',
      tags: [
        { label: 'Salted Caramel', style: 'primary' },
        { label: 'Pure Vanilla', style: 'subtle' },
      ],
      variants: [
        { label: 'Cake Slice', price: 1600 },
        { label: 'Full Cake', price: 18500 },
      ],
    },
    {
      id: 'bb-arabian-knight',
      category: 'signature-cakes',
      name: 'Arabian Knight',
      description: 'Exotic fragrant sponge layered with delicate rosewater cream, crunchy pistachios, and edible rose petals.',
      image: 'assets/images/menu/arabian-knight.jpg',
      tags: [
        { label: 'Signature Creation', style: 'rose' },
        { label: 'Rose & Pistachio', style: 'subtle' },
      ],
      variants: [
        { label: 'Cake Slice', price: 1600 },
        { label: 'Full Cake', price: 18500 },
      ],
    },
    {
      id: 'bb-tiramisu-cake',
      category: 'signature-cakes',
      name: 'Tiramisu Cake',
      description: 'Espresso-soaked sponge layered with rich mascarpone cream and finished with dark chocolate glaze.',
      image: 'assets/images/menu/tiramisu-cake.jpg',
      tags: [
        { label: 'Coffee Infused', style: 'primary' },
        { label: 'Mascarpone', style: 'subtle' },
      ],
      variants: [
        { label: 'Cake Slice', price: 1600 },
        { label: 'Full Cake', price: 18500 },
      ],
    },
    {
      id: 'bb-carrot-cake',
      category: 'signature-cakes',
      name: 'Carrot Cake',
      description: 'Warmly spiced moist carrot sponge finished with velvety cream cheese frosting and hand-piped carrot accents.',
      image: 'assets/images/menu/carrot-cake.jpg',
      tags: [
        { label: 'Spiced Classic', style: 'primary' },
        { label: 'Cream Cheese', style: 'subtle' },
      ],
      variants: [
        { label: 'Cake Slice', price: 1650 },
        { label: 'Full Cake', price: 18500 },
      ],
    },
    {
      id: 'bb-passion-curd',
      category: 'signature-cakes',
      name: 'Passion Curd Cake',
      description: 'Fluffy vanilla sponge layered with tangy Sri Lankan passionfruit curd and light whipped frosting.',
      image: 'assets/images/menu/passion-curd-cake.jpg',
      tags: [
        { label: 'Tropical Curd', style: 'rose' },
        { label: 'Light & Zesty', style: 'subtle' },
      ],
      variants: [
        { label: 'Slice', price: 1600 },
        { label: 'Full Cake', price: 18500 },
      ],
    },
    {
      id: 'bb-rainbow-cake',
      category: 'signature-cakes',
      name: 'Rainbow Cake',
      description: 'Six vibrant colorful vanilla sponge layers wrapped in creamy white buttercream and festive rainbow sprinkles.',
      image: 'assets/images/menu/rainbow-cake.jpg',
      tags: [
        { label: 'Birthday Favorite', style: 'rose' },
        { label: '6 Layers', style: 'subtle' },
      ],
      variants: [
        { label: 'Cake Slice', price: 1400 },
        { label: 'Full Cake', price: 16000 },
      ],
    },
    {
      id: 'bb-ribbon-cake',
      category: 'signature-cakes',
      name: 'Ribbon Cake',
      description: 'Nostalgic Sri Lankan tri-color vanilla butter sponge layered with classic pastel buttercream frosting.',
      image: 'assets/images/menu/ribbon-cake.jpg',
      tags: [
        { label: 'Sri Lankan Classic', style: 'rose' },
        { label: 'Pure Butter', style: 'subtle' },
      ],
      variants: [
        { label: 'Slice', price: 1150 },
        { label: 'Full Cake', price: 13500 },
      ],
    },
    {
      id: 'bb-butter-cake',
      category: 'signature-cakes',
      name: 'Butter Cake',
      description: 'Butter Boutique’s signature golden, melt-in-your-mouth pure-butter tea cake—available in 250g, 500g, or 1kg.',
      image: 'assets/images/menu/butter-cake.jpg',
      tags: [
        { label: '100% Pure Butter', style: 'rose' },
        { label: 'House Staple', style: 'subtle' },
      ],
      variants: [
        { label: '250g', price: 1150 },
        { label: '500g', price: 2300 },
        { label: '1kg', price: 4500 },
      ],
    },

    // =========================================================================
    // 2. CHEESECAKES (6 Official Items from The Cake Collection)
    // =========================================================================
    {
      id: 'bb-burnt-cheesecake',
      category: 'cheesecakes',
      name: 'Burnt Cheesecake',
      description: 'Butter Boutique’s iconic caramelized Burnt Basque Cheesecake with an ultra-creamy, custardy center.',
      image: 'assets/images/menu/burnt-cheesecake.jpg',
      tags: [
        { label: 'Bestseller', style: 'rose' },
        { label: 'San Sebastian', style: 'primary' },
      ],
      variants: [
        { label: 'Cake Slice', price: 2600 },
        { label: 'Full Cake', price: 28000 },
      ],
    },
    {
      id: 'bb-baked-biscoff-cheesecake',
      category: 'cheesecakes',
      name: 'Baked Biscoff Cheesecake',
      description: 'Rich baked Lotus Biscoff cheesecake layered over a spiced biscuit base and crowned with melted Biscoff spread.',
      image: 'assets/images/menu/baked-biscoff-cheesecake.jpg',
      tags: [
        { label: 'Lotus Biscoff', style: 'rose' },
        { label: 'Baked Rich', style: 'primary' },
      ],
      variants: [
        { label: 'Slice', price: 2750 },
        { label: 'Full Cake', price: 27000 },
      ],
    },
    {
      id: 'bb-double-choco-cheesecake',
      category: 'cheesecakes',
      name: 'Double Chocolate Cheesecake',
      description: 'Creamy baked vanilla cheesecake marbled with a rich velvety chocolate cheesecake center on a buttery biscuit crust.',
      image: 'assets/images/menu/double-chocolate-cheesecake.jpg',
      tags: [
        { label: 'Layered Baked', style: 'primary' },
        { label: 'Double Choco', style: 'subtle' },
      ],
      variants: [
        { label: 'Cake Slice', price: 2400 },
        { label: 'Full Cake', price: 23500 },
      ],
    },
    {
      id: 'bb-blueberry-cheesecake',
      category: 'cheesecakes',
      name: 'Blueberry Cheesecake',
      description: 'Velvety baked cheesecake on a crisp biscuit base crowned with luscious whole-berry blueberry compote.',
      image: 'assets/images/menu/blueberry-cheesecake.jpg',
      tags: [
        { label: 'Rosmead Classic', style: 'primary' },
        { label: 'Whole Berries', style: 'subtle' },
      ],
      variants: [
        { label: 'Cake Slice', price: 2400 },
        { label: 'Full Cake', price: 23500 },
      ],
    },
    {
      id: 'bb-pistachio-cheesecake',
      category: 'cheesecakes',
      name: 'Pistachio Cheesecake',
      description: 'Silky roasted pistachio baked cheesecake topped with crushed green pistachios on a golden biscuit crust.',
      image: 'assets/images/menu/pistachio-cheesecake.jpg',
      tags: [
        { label: 'Roasted Pistachio', style: 'rose' },
        { label: 'Baked Creamy', style: 'subtle' },
      ],
      variants: [
        { label: 'Cake Slice', price: 2400 },
        { label: 'Full Cake', price: 23500 },
      ],
    },
    {
      id: 'bb-sapporo-cheesecake',
      category: 'cheesecakes',
      name: 'Sapporo Cheesecake',
      description: 'Feather-light, soufflé-soft Japanese-style baked cheesecake with a delicate golden top and cloud-like texture.',
      image: 'assets/images/menu/sapporo-cheesecake.jpg',
      tags: [
        { label: 'Light & Fluffy', style: 'primary' },
        { label: 'Japanese Style', style: 'subtle' },
      ],
      variants: [
        { label: 'Cake Slice', price: 1700 },
        { label: 'Full Cake', price: 13500 },
      ],
    },

    // =========================================================================
    // 3. TARTS, BROWNIES & BAKES (11 Official Items from The Cake Collection)
    // =========================================================================
    {
      id: 'bb-apple-pie',
      category: 'pastries-bakes',
      name: 'Apple Pie',
      description: 'Flaky golden butter pastry packed with warm Ceylon cinnamon-spiced caramelized apples and dusted with icing sugar.',
      image: 'assets/images/menu/apple-pie.jpg',
      tags: [
        { label: 'Flaky Crust', style: 'primary' },
        { label: 'Slice & Full', style: 'subtle' },
      ],
      variants: [
        { label: 'Slice', price: 2000 },
        { label: 'Full Cake', price: 16000 },
      ],
    },
    {
      id: 'bb-cherry-almond-tart',
      category: 'pastries-bakes',
      name: 'Cherry Almond Tart',
      description: 'Buttery almond frangipane tart studded with juicy dark cherries and toasted flaked almonds.',
      image: 'assets/images/menu/cherry-almond-tart.jpg',
      tags: [
        { label: 'Almond Frangipane', style: 'rose' },
        { label: 'Slice & Full', style: 'subtle' },
      ],
      variants: [
        { label: 'Slice', price: 1700 },
        { label: 'Full Cake', price: 20000 },
      ],
    },
    {
      id: 'bb-triple-choco-brownie',
      category: 'pastries-bakes',
      name: 'Triple Chocolate Brownie',
      description: 'Ultra-fudgy crackle-top brownie baked with three rich chocolates for deep cocoa indulgence in every bite.',
      image: 'assets/images/menu/triple-chocolate-brownie.jpg',
      tags: [
        { label: 'Fudgy Classic', style: 'rose' },
        { label: 'Triple Cocoa', style: 'subtle' },
      ],
      variants: [
        { label: 'Per Piece', price: 1250 },
      ],
    },
    {
      id: 'bb-salted-caramel-nut-bar',
      category: 'pastries-bakes',
      name: 'Salted Caramel Mixed Nut Bar',
      description: 'Crunchy roasted pistachios and cashews layered with gooey salted caramel and dipped in dark chocolate.',
      image: 'assets/images/menu/salted-caramel-mixed-nut-bar.jpg',
      tags: [
        { label: 'Pistachio & Cashew', style: 'primary' },
        { label: 'Per Bar', style: 'subtle' },
      ],
      variants: [
        { label: 'Per Bar', price: 1200 },
      ],
    },
    {
      id: 'bb-rocky-road-bar',
      category: 'pastries-bakes',
      name: 'Rocky Road Bar',
      description: 'Rich chocolate fudge bar packed with soft marshmallows, toasted nuts, and bright glacé cherries.',
      image: 'assets/images/menu/rocky-road-bar.jpg',
      tags: [
        { label: 'No-Bake Fudge', style: 'primary' },
        { label: 'Marshmallow & Nuts', style: 'subtle' },
      ],
      variants: [
        { label: 'Per Bar', price: 850 },
      ],
    },
    {
      id: 'bb-red-velvet-cupcake',
      category: 'pastries-bakes',
      name: 'Red Velvet Cupcake',
      description: 'Moist individual red velvet cupcake swirled high with velvety cream cheese frosting and crimson crumbs.',
      image: 'assets/images/menu/red-velvet-cupcake.jpg',
      tags: [
        { label: 'Baked Daily', style: 'rose' },
        { label: 'Cream Cheese', style: 'subtle' },
      ],
      variants: [
        { label: 'Per One', price: 1150 },
      ],
    },
    {
      id: 'bb-choco-cupcake',
      category: 'pastries-bakes',
      name: 'Chocolate Cupcake',
      description: 'Fluffy rich chocolate cupcake topped with whipped chocolate buttercream swirl and colorful festive sprinkles.',
      image: 'assets/images/menu/chocolate-cupcake.jpg',
      tags: [
        { label: 'Baked Daily', style: 'primary' },
        { label: 'Rich Cocoa', style: 'subtle' },
      ],
      variants: [
        { label: 'Per One', price: 850 },
      ],
    },
    {
      id: 'bb-eclairs',
      category: 'pastries-bakes',
      name: 'Eclairs',
      description: 'Crisp French choux pastry generously piped with silky pastry cream and glazed in Coffee, Chocolate, or Nutella.',
      image: 'assets/images/menu/eclairs.jpg',
      tags: [
        { label: 'French Choux', style: 'rose' },
        { label: '3 Flavors', style: 'primary' },
      ],
      variants: [
        { label: 'Coffee', price: 600 },
        { label: 'Chocolate', price: 650 },
        { label: 'Nutella', price: 700 },
      ],
    },
    {
      id: 'bb-choco-chip-cookies',
      category: 'pastries-bakes',
      name: 'Chocolate Chip Cookies',
      description: 'Warm, chewy pure-butter cookies loaded with melted chocolate chips (03 Nos Pack).',
      image: 'assets/images/menu/chocolate-chip-cookies.jpg',
      tags: [
        { label: '03 Nos Pack', style: 'primary' },
        { label: 'Pure Butter', style: 'subtle' },
      ],
      variants: [
        { label: '03 Nos Pack', price: 1150 },
      ],
    },
    {
      id: 'bb-cinnamon-roll',
      category: 'pastries-bakes',
      name: 'Cinnamon Roll',
      description: 'Pillow-soft baked brioche spiral generously swirled with aromatic Ceylon cinnamon sugar.',
      image: 'assets/images/menu/cinnamon-roll.jpg',
      tags: [
        { label: 'Ceylon Cinnamon', style: 'primary' },
        { label: 'Freshly Baked', style: 'subtle' },
      ],
      variants: [
        { label: 'Per One', price: 1250 },
      ],
    },
    {
      id: 'bb-paris-brest',
      category: 'pastries-bakes',
      name: 'Paris Brest',
      description: 'Delicate French choux pastry ring filled with silky vanilla pastry cream, whipped chantilly, and fresh strawberries.',
      image: 'assets/images/menu/paris-brest.jpg',
      tags: [
        { label: 'French Patisserie', style: 'rose' },
        { label: 'Fresh Strawberries', style: 'subtle' },
      ],
      variants: [
        { label: 'Per One', price: 1150 },
      ],
    },

    // =========================================================================
    // 4. SEASONAL FOOD COLLECTION (9 Official Offerings)
    // =========================================================================
    {
      id: 'bb-cake-cans',
      category: 'seasonal-food',
      name: 'Signature Cake Cans',
      description: 'Butter Boutique’s viral layered mousse cakes sealed fresh in clear pop-top cans—choose Biscoff, Pistachio, Nutella, or Tiramisu.',
      image: 'assets/images/menu/signature-cake-cans.jpg',
      tags: [
        { label: 'Viral Cake Can', style: 'rose' },
        { label: '4 Flavors', style: 'primary' },
      ],
      variants: [
        { label: 'Pistachio Mousse', price: 2200 },
        { label: 'Biscoff Mousse', price: 2200 },
        { label: 'Nutella Mousse', price: 2200 },
        { label: 'Tiramisu Cream', price: 2200 },
      ],
    },
    {
      id: 'bb-mini-tarts',
      category: 'seasonal-food',
      name: 'Mini Tarts & Gift Boxes',
      description: 'Crisp butter-pastry mini tarts in Salted Caramel & Chocolate, Lemon Meringue, or Raspberry Mousse—individually or in gift boxes.',
      image: 'assets/images/menu/mini-tarts.jpg',
      tags: [
        { label: 'Seasonal Treat', style: 'rose' },
        { label: 'Single or Box', style: 'primary' },
      ],
      variants: [
        { label: 'Salted Caramel & Choco', price: 650 },
        { label: 'Lemon Meringue', price: 650 },
        { label: 'Raspberry Mousse', price: 650 },
        { label: 'Mini Tart Box (3pcs)', price: 1800 },
        { label: 'Mini Tart Box (6pcs)', price: 3450 },
      ],
    },
    {
      id: 'bb-mini-eclair-box',
      category: 'seasonal-food',
      name: 'Mini Eclair Box (8pcs)',
      description: 'Curated seasonal box of 8 gourmet mini eclairs featuring Pistachio, Nutella, Coconut, and Lotus Biscoff glazes.',
      image: 'assets/images/menu/mini-eclair-box.jpg',
      tags: [
        { label: '8pcs Gift Box', style: 'rose' },
        { label: '4 Assorted Flavors', style: 'primary' },
      ],
      variants: [
        { label: 'Box of 8pcs', price: 2500 },
      ],
    },
    {
      id: 'bb-raspberry-meringue',
      category: 'seasonal-food',
      name: 'Raspberry Meringue',
      description: 'Delicate vanilla sponge layered with berry cream, tart raspberry coulis, and toasted torch-kissed Swiss meringue.',
      image: 'assets/images/menu/raspberry-meringue.jpg',
      tags: [
        { label: 'Seasonal Special', style: 'rose' },
        { label: 'Toasted Meringue', style: 'subtle' },
      ],
      variants: [
        { label: 'Slice', price: 1400 },
        { label: 'Full Cake', price: 16500 },
      ],
    },
    {
      id: 'bb-tiramisu-tart',
      category: 'seasonal-food',
      name: 'Tiramisu Tart',
      description: 'Crisp fluted tart shell layered with espresso-soaked sponge, dark chocolate ganache, and piped mascarpone cream.',
      image: 'assets/images/menu/tiramisu-tart.jpg',
      tags: [
        { label: 'Seasonal Special', style: 'rose' },
        { label: 'Espresso & Cocoa', style: 'subtle' },
      ],
      variants: [
        { label: 'Slice', price: 1550 },
        { label: 'Full Cake', price: 15000 },
      ],
    },
    {
      id: 'bb-choco-cashew-delight',
      category: 'seasonal-food',
      name: 'Chocolate Cashew Nuts Delight',
      description: 'Decadent layered chocolate mousse cake loaded with toasted Sri Lankan cashews and glossy chocolate glaze.',
      image: 'assets/images/menu/chocolate-cashew-nuts-delight.jpg',
      tags: [
        { label: 'Seasonal Special', style: 'rose' },
        { label: 'Toasted Cashews', style: 'subtle' },
      ],
      variants: [
        { label: 'Slice', price: 1650 },
        { label: 'Full Cake', price: 16500 },
      ],
    },
    {
      id: 'bb-velvet-triangle',
      category: 'seasonal-food',
      name: 'Velvet Triangle',
      description: 'Showstopping geometric red velvet layer slice coated in creamy frosting and festive golden crumb coating.',
      image: 'assets/images/menu/velvet-triangle.jpg',
      tags: [
        { label: 'Festive Slice', style: 'rose' },
        { label: 'Red Velvet', style: 'subtle' },
      ],
      variants: [
        { label: 'Slice', price: 1450 },
      ],
    },
    {
      id: 'bb-blondie',
      category: 'seasonal-food',
      name: 'Blondie',
      description: 'Chewy caramelized brown-butter blondie square studded with dark chocolate chips and crisp cookie chunks.',
      image: 'assets/images/menu/blondie.jpg',
      tags: [
        { label: 'Seasonal Bake', style: 'primary' },
        { label: 'Brown Butter', style: 'subtle' },
      ],
      variants: [
        { label: 'Slice', price: 780 },
      ],
    },
    {
      id: 'bb-ginger-man-pack',
      category: 'seasonal-food',
      name: 'Ginger Man Pack (5 nos)',
      description: 'Spiced festive gingerbread cookies hand-decorated with cheerful royal icing—5 charming cookies per pack.',
      image: 'assets/images/menu/ginger-man-pack.jpg',
      tags: [
        { label: 'Festive Pack', style: 'rose' },
        { label: '5 Cookies', style: 'subtle' },
      ],
      variants: [
        { label: 'Pack (5 nos)', price: 850 },
      ],
    },

    // =========================================================================
    // 5. SIP THE CHRISTMAS MAGIC — OFFICIAL FESTIVE DRINKS (9 Real Drinks)
    // =========================================================================
    {
      id: 'bb-xmas-raspberry-magic',
      category: 'festive-drinks',
      name: 'Raspberry Magic',
      description: 'Tri-layered chilled cocoa, creamy milk, and whipped pink raspberry foam finished with festive holiday sprinkles.',
      image: 'assets/images/drink-raspberry-magic.jpg',
      tags: [
        { label: 'Christmas Special', style: 'rose' },
        { label: 'Iced Layered', style: 'subtle' },
      ],
      variants: [
        { label: 'Standard', price: 1650 },
      ],
    },
    {
      id: 'bb-xmas-choco-mocha-frappe',
      category: 'festive-drinks',
      name: 'Choco Mocha Frappe',
      description: 'Rich blended Belgian chocolate and specialty espresso frappe crowned with fluffy whipped cream, choco chips, and a candy cane.',
      image: 'assets/images/drink-choco-mocha.jpg',
      tags: [
        { label: 'Festive Frappe', style: 'rose' },
        { label: 'Candy Cane', style: 'primary' },
      ],
      variants: [
        { label: 'Standard', price: 2050 },
      ],
    },
    {
      id: 'bb-xmas-banana-milo',
      category: 'festive-drinks',
      name: 'Banana Milo',
      description: 'Nostalgic Sri Lankan Milo chocolate malt layered beneath velvety chilled banana milk and dusted with rich Milo powder.',
      image: 'assets/images/drink-banana-milo.jpg',
      tags: [
        { label: 'Christmas Special', style: 'rose' },
        { label: 'Colombo Classic', style: 'subtle' },
      ],
      variants: [
        { label: 'Standard', price: 1850 },
      ],
    },
    {
      id: 'bb-xmas-banana-cloud',
      category: 'festive-drinks',
      name: 'Banana Cloud',
      description: 'Ultra-creamy whipped banana milk topped with a cloud of vanilla cream and luscious golden caramel drizzle.',
      image: 'assets/images/drink-banana-cloud.jpg',
      tags: [
        { label: 'Creamy Cloud', style: 'rose' },
        { label: 'Caramel Swirl', style: 'subtle' },
      ],
      variants: [
        { label: 'Standard', price: 2050 },
      ],
    },
    {
      id: 'bb-xmas-nutella-bliss',
      category: 'festive-drinks',
      name: 'Nutella Bliss',
      description: 'Indulgent chilled milk swirled over real hazelnut Nutella chocolate fudge—smooth, rich, and irresistibly comforting.',
      image: 'assets/images/drink-nutella-bliss.jpg',
      tags: [
        { label: 'Real Nutella', style: 'rose' },
        { label: 'Chilled', style: 'primary' },
      ],
      variants: [
        { label: 'Standard', price: 1900 },
      ],
    },
    {
      id: 'bb-xmas-pink-frost',
      category: 'festive-drinks',
      name: 'Pink Frost',
      description: 'Butter Boutique’s signature berry-pink festive creation swirled with strawberry cream, whipped frosting, and a classic candy cane.',
      image: 'assets/images/drink-pink-frost.jpg',
      tags: [
        { label: 'Signature Pink', style: 'rose' },
        { label: 'Limited Edition', style: 'primary' },
      ],
      variants: [
        { label: 'Standard', price: 1850 },
      ],
    },
    {
      id: 'bb-xmas-tiramisu-mocha',
      category: 'festive-drinks',
      name: 'Tiramisu Mocha',
      description: 'Bold dark mocha espresso layered beneath silky tiramisu-inspired mascarpone milk and dusted with fine cocoa.',
      image: 'assets/images/drink-tiramisu-mocha.jpg',
      tags: [
        { label: 'Coffee Lover', style: 'primary' },
        { label: 'Christmas Special', style: 'rose' },
      ],
      variants: [
        { label: 'Standard', price: 1850 },
      ],
    },
    {
      id: 'bb-xmas-mango-matcha',
      category: 'festive-drinks',
      name: 'Mango Paradise Matcha',
      description: 'Tropical golden Sri Lankan mango puree layered with chilled milk and ceremonial Kyoto green matcha—bright and refreshing.',
      image: 'assets/images/drink-mango-matcha.jpg',
      tags: [
        { label: 'Kyoto Matcha', style: 'rose' },
        { label: 'Tropical Mango', style: 'subtle' },
      ],
      variants: [
        { label: 'Standard', price: 1950 },
      ],
    },
    {
      id: 'bb-xmas-banana-shot',
      category: 'festive-drinks',
      name: 'Banana Cool Shot',
      description: 'A punchy chilled espresso shot poured over velvety banana cream—the ultimate sweet afternoon pick-me-up.',
      image: 'assets/images/drink-banana-shot.jpg',
      tags: [
        { label: 'Espresso Shot', style: 'primary' },
        { label: 'Festive Mini', style: 'subtle' },
      ],
      variants: [
        { label: 'Standard', price: 1100 },
      ],
    },

    // =========================================================================
    // 6. SPECIALTY COFFEE, MATCHA & BEVERAGES (Official Rosmead Bar Menu)
    // =========================================================================
    {
      id: 'bb-iced-matcha',
      category: 'coffee-beverages',
      name: 'BB Kyoto Iced Matcha Latte Bar',
      description: 'Ceremonial-grade Kyoto Japanese green matcha whisked over chilled milk—available Sweetened, Unsweetened, Strawberry, Vanilla, or Banana Matcha.',
      image: 'https://images.unsplash.com/photo-1749280447307-31a68eb38673?auto=format&fit=crop&w=900&q=85',
      tags: [
        { label: 'Kyoto Ceremonial', style: 'rose' },
        { label: 'Rosmead Bar', style: 'subtle' },
      ],
      variants: [
        { label: 'Reg (Sweet)', price: 1800 },
        { label: 'Lrg (Sweet)', price: 2100 },
        { label: 'Strawberry (Lrg)', price: 2250 },
        { label: 'Vanilla (Lrg)', price: 2250 },
        { label: 'Banana (Lrg)', price: 2300 },
        { label: 'Unsweet (Lrg)', price: 2450 },
      ],
    },
    {
      id: 'bb-iced-latte-macchiato',
      category: 'coffee-beverages',
      name: 'Iced Latte, Vanilla & Salted Caramel',
      description: 'Freshly pulled double espresso poured over crystal ice and cold milk—choose classic Iced Latte, Iced Vanilla Latte, or Salted Caramel Macchiato.',
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85',
      tags: [
        { label: 'Chilled Brew', style: 'primary' },
        { label: 'Rosmead Bar', style: 'subtle' },
      ],
      variants: [
        { label: 'Iced Latte (Reg)', price: 1300 },
        { label: 'Iced Latte (Lrg)', price: 1650 },
        { label: 'Iced Vanilla (Lrg)', price: 1900 },
        { label: 'Salted Caramel (Lrg)', price: 1900 },
      ],
    },
    {
      id: 'bb-flat-white-frostino',
      category: 'coffee-beverages',
      name: 'Flat White, Milo Crunch & Frostinos',
      description: 'Velvety hot Flat White, refreshing Passion Soda Bubbles, signature Milo Crunch, and our rich blended Nutella Frostino.',
      image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=900&q=85',
      tags: [
        { label: 'Hot & Blended', style: 'primary' },
        { label: 'Barista Bar', style: 'subtle' },
      ],
      variants: [
        { label: 'Flat White', price: 1150 },
        { label: 'Passion Soda', price: 2150 },
        { label: 'Milo Crunch (Lrg)', price: 2200 },
        { label: 'Nutella Frostino', price: 2500 },
      ],
    },
  ];

  // Application State
  let activeCategory = 'all';
  let searchQuery = '';
  const selectedVariantIdx = {};
  MENU_ITEMS.forEach((item) => {
    selectedVariantIdx[item.id] = 0;
  });

  let cart = loadCart();

  // DOM References
  const siteHeader = document.getElementById('site-header');
  const menuGrid = document.getElementById('menu-grid');
  const categoryTabs = document.getElementById('category-tabs');
  const menuSearchInput = document.getElementById('menu-search-input');
  const menuCountEl = document.getElementById('menu-result-count');
  const navCartCount = document.getElementById('nav-cart-count');
  const openCartBtn = document.getElementById('open-cart-btn');
  const footerOpenCart = document.getElementById('footer-open-cart');
  const closeCartBtn = document.getElementById('close-cart-btn');
  const cartBrowseBtn = document.getElementById('cart-browse-btn');
  const cartBackdrop = document.getElementById('cart-backdrop');
  const cartDrawer = document.getElementById('cart-drawer');
  const cartEmpty = document.getElementById('cart-empty');
  const cartItemsList = document.getElementById('cart-items-list');
  const cartCheckoutForm = document.getElementById('cart-checkout-form');
  const cartFooter = document.getElementById('cart-footer');
  const cartItemSummary = document.getElementById('cart-item-summary');
  const cartSubtotalEl = document.getElementById('cart-subtotal');
  const cartGrandTotalEl = document.getElementById('cart-grand-total');
  const cartErrorEl = document.getElementById('cart-error');
  const cartAddressGroup = document.getElementById('cart-address-group');
  const whatsappCheckoutBtn = document.getElementById('whatsapp-checkout-btn');

  // Mobile Menu
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNavDrawer = document.getElementById('mobile-nav-drawer');

  // Custom Cake Form
  const customCakeForm = document.getElementById('custom-cake-form');
  const ccErrorEl = document.getElementById('cc-error');
  const ccModalSubmitBtn = document.getElementById('cc-modal-submit-btn');
  const ccDateInput = document.getElementById('cc-date');

  // Modals
  const confirmationModal = document.getElementById('confirmation-modal');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalPreviewText = document.getElementById('modal-preview-text');
  const modalWaLink = document.getElementById('modal-wa-link');
  const modalTrackBtn = document.getElementById('modal-track-btn');
  const modalCopyBtn = document.getElementById('modal-copy-btn');

  // Live Order & Inquiry Tracker Drawer
  const openTrackerBtn = document.getElementById('open-tracker-btn');
  const mobileOpenTracker = document.getElementById('mobile-open-tracker');
  const footerOpenTracker = document.getElementById('footer-open-tracker');
  const closeTrackerBtn = document.getElementById('close-tracker-btn');
  const trackerBackdrop = document.getElementById('tracker-backdrop');
  const trackerDrawer = document.getElementById('tracker-drawer');
  const navOrdersCount = document.getElementById('nav-orders-count');
  const trackerSummary = document.getElementById('tracker-summary');
  const trackerList = document.getElementById('tracker-list');
  const trackerOrdersPill = document.getElementById('tracker-orders-pill');
  const trackerInquiriesPill = document.getElementById('tracker-inquiries-pill');
  const trackerLookupForm = document.getElementById('tracker-lookup-form');
  const trackerRefInput = document.getElementById('tracker-ref-input');
  const trackerLookupResult = document.getElementById('tracker-lookup-result');

  let activeTrackerTab = 'orders';
  let liveOrders = [];
  let liveInquiries = [];
  let isSubmittingOrder = false;
  let isSubmittingInquiry = false;

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Lightbox
  const lightboxModal = document.getElementById('lightbox-modal');
  const closeLightboxBtn = document.getElementById('close-lightbox-btn');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');

  const toastContainer = document.getElementById('toast-container');

  // Helpers
  function formatLKR(amount) {
    return `LKR ${Number(amount).toLocaleString('en-LK')}`;
  }

  function loadCart() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }

  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span style="color:var(--gold-light)">✦</span> <span>${message}</span>`;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 2800);
  }

  function setMinimumCustomDate() {
    if (!ccDateInput) return;
    const minDate = new Date();
    minDate.setDate(minDate.getDate() + 2);
    const yyyy = minDate.getFullYear();
    const mm = String(minDate.getMonth() + 1).padStart(2, '0');
    const dd = String(minDate.getDate()).padStart(2, '0');
    ccDateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  // =========================================================================
  // Menu Rendering & Variant Selection
  // =========================================================================
  function renderMenu() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = MENU_ITEMS.filter((item) => {
      const catMatch = activeCategory === 'all' || item.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = [
        item.name,
        item.description,
        CATEGORY_LABELS[item.category] || '',
        ...item.variants.map((v) => v.label),
      ].join(' ').toLowerCase();
      return haystack.includes(q);
    });

    if (menuCountEl) {
      menuCountEl.textContent = `Showing ${filtered.length} of ${MENU_ITEMS.length} official items`;
    }

    if (filtered.length === 0) {
      menuGrid.innerHTML = `
        <div class="menu-empty-state">
          <p>No menu items match "<strong>${searchQuery.replace(/</g, '&lt;')}</strong>".</p>
          <button type="button" class="btn btn-outline-gold btn-sm" id="reset-menu-search">Show All Items</button>
        </div>
      `;
      const resetBtn = document.getElementById('reset-menu-search');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          searchQuery = '';
          activeCategory = 'all';
          if (menuSearchInput) menuSearchInput.value = '';
          categoryTabs.querySelectorAll('.cat-tab').forEach((tab) => {
            const isAll = tab.dataset.category === 'all';
            tab.classList.toggle('active', isAll);
            tab.setAttribute('aria-selected', String(isAll));
          });
          renderMenu();
        });
      }
      return;
    }

    menuGrid.innerHTML = filtered
      .map((item) => {
        const vIdx = selectedVariantIdx[item.id] ?? 0;
        const activeVariant = item.variants[vIdx];

        const tagsHtml = item.tags
          .map((t) => `<span class="p-tag p-tag-${t.style}">${t.label}</span>`)
          .join('');

        const variantsHtml = item.variants
          .map(
            (v, idx) => `
            <button
              type="button"
              class="variant-btn ${idx === vIdx ? 'active' : ''}"
              data-product-id="${item.id}"
              data-variant-idx="${idx}"
              aria-pressed="${idx === vIdx}"
            >
              ${v.label}
            </button>`
          )
          .join('');

        return `
          <article class="product-card" data-product-card="${item.id}">
            <div class="product-media">
              <img src="${item.image}" onerror="this.onerror=null;this.src='assets/images/menu/double-chocolate-fudge-cake.jpg';" alt="${item.name}" loading="lazy" />
              <div class="product-tags">${tagsHtml}</div>
            </div>
            <div class="product-body">
              <span class="product-category-label">${CATEGORY_LABELS[item.category]}</span>
              <h3 class="product-title">${item.name}</h3>
              <p class="product-desc">${item.description}</p>

              <div class="variant-section">
                <span class="variant-label">Select Size / Option</span>
                <div class="variant-pills">${variantsHtml}</div>
              </div>

              <div class="product-footer">
                <div class="product-price-wrap">
                  <span class="price-currency">Price</span>
                  <span class="product-price" data-price-for="${item.id}">${formatLKR(activeVariant.price)}</span>
                </div>
                <button type="button" class="btn-add-cart" data-add-id="${item.id}">
                  <span>+ Add to Order</span>
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // Handle instant menu search
  if (menuSearchInput) {
    menuSearchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderMenu();
    });
  }

  // Handle category filter clicks
  categoryTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('.cat-tab');
    if (!btn) return;
    activeCategory = btn.dataset.category;

    categoryTabs.querySelectorAll('.cat-tab').forEach((tab) => {
      const isActive = tab === btn;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });

    renderMenu();
  });

  // Handle variant clicks and Add to Order clicks inside menuGrid
  menuGrid.addEventListener('click', (e) => {
    const variantBtn = e.target.closest('.variant-btn');
    if (variantBtn) {
      const productId = variantBtn.dataset.productId;
      const idx = Number(variantBtn.dataset.variantIdx);
      const product = MENU_ITEMS.find((p) => p.id === productId);
      if (!product) return;

      selectedVariantIdx[productId] = idx;

      // Update active button state in this card
      const card = variantBtn.closest('.product-card');
      card.querySelectorAll('.variant-btn').forEach((b) => {
        const active = Number(b.dataset.variantIdx) === idx;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      // Dynamically update price with subtle animation
      const priceEl = card.querySelector(`[data-price-for="${productId}"]`);
      if (priceEl) {
        priceEl.textContent = formatLKR(product.variants[idx].price);
        priceEl.classList.remove('price-pop');
        void priceEl.offsetWidth;
        priceEl.classList.add('price-pop');
        setTimeout(() => priceEl.classList.remove('price-pop'), 260);
      }
      return;
    }

    const addBtn = e.target.closest('.btn-add-cart');
    if (addBtn) {
      const productId = addBtn.dataset.addId;
      const product = MENU_ITEMS.find((p) => p.id === productId);
      if (!product) return;
      const vIdx = selectedVariantIdx[productId] ?? 0;
      const variant = product.variants[vIdx];

      addToCart({
        id: product.id,
        name: product.name,
        variant: variant.label,
        price: variant.price,
        image: product.image,
      });

      // Micro feedback on button
      const origHtml = addBtn.innerHTML;
      addBtn.classList.add('added');
      addBtn.innerHTML = '<span>✓ Added</span>';
      setTimeout(() => {
        addBtn.classList.remove('added');
        addBtn.innerHTML = origHtml;
      }, 950);
    }
  });

  // Claim Special Highlights buttons & jump-to-festive helper
  document.querySelectorAll('.claim-offer-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.jumpCategory) {
        const targetTab = categoryTabs.querySelector(`[data-category="${btn.dataset.jumpCategory}"]`);
        if (targetTab) targetTab.click();
        document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
        return;
      }
      const offer = OFFERS[btn.dataset.offerId];
      if (!offer) return;
      addToCart(offer);
      openCartDrawer();
    });
  });

  // =========================================================================
  // Cart State Management & Drawer UI
  // =========================================================================
  function addToCart(entry) {
    const key = `${entry.id}__${entry.variant}`;
    const existing = cart.find((item) => item.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        key,
        id: entry.id,
        name: entry.name,
        variant: entry.variant,
        price: entry.price,
        image: entry.image,
        qty: 1,
      });
    }
    saveCart();
    renderCart();
    bumpCartBadge();
    showToast(`Added ${entry.name} (${entry.variant}) to your order`);
  }

  function updateCartQty(key, delta) {
    const idx = cart.findIndex((i) => i.key === key);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }
    saveCart();
    renderCart();
  }

  function removeCartItem(key) {
    cart = cart.filter((i) => i.key !== key);
    saveCart();
    renderCart();
  }

  function bumpCartBadge() {
    navCartCount.classList.remove('bump');
    void navCartCount.offsetWidth;
    navCartCount.classList.add('bump');
    setTimeout(() => navCartCount.classList.remove('bump'), 300);
  }

  function renderCart() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    navCartCount.textContent = String(totalCount);
    cartItemSummary.textContent = `${totalCount} ${totalCount === 1 ? 'item' : 'items'} selected`;
    cartSubtotalEl.textContent = formatLKR(subtotal);
    cartGrandTotalEl.textContent = formatLKR(subtotal);

    const hasItems = cart.length > 0;
    cartEmpty.style.display = hasItems ? 'none' : 'block';
    cartItemsList.style.display = hasItems ? 'grid' : 'none';
    cartCheckoutForm.style.display = hasItems ? 'block' : 'none';
    cartFooter.style.display = hasItems ? 'block' : 'none';

    if (!hasItems) {
      cartItemsList.innerHTML = '';
      cartErrorEl.textContent = '';
      return;
    }

    cartItemsList.innerHTML = cart
      .map(
        (item) => `
        <div class="cart-item-row" data-cart-key="${item.key}">
          <img src="${item.image}" onerror="this.onerror=null;this.src='assets/images/cake-chocolate.jpg';" alt="${item.name}" class="cart-item-img" />
          <div>
            <div class="cart-item-top">
              <span class="cart-item-title">${item.name}</span>
              <button type="button" class="cart-remove-btn" data-remove="${item.key}" aria-label="Remove ${item.name}">&times;</button>
            </div>
            <span class="cart-item-variant">${item.variant}</span>
            <div class="cart-item-bottom">
              <div class="qty-control">
                <button type="button" class="qty-btn" data-qty-minus="${item.key}" aria-label="Decrease quantity">−</button>
                <span class="qty-val">${item.qty}</span>
                <button type="button" class="qty-btn" data-qty-plus="${item.key}" aria-label="Increase quantity">+</button>
              </div>
              <span class="cart-item-price">${formatLKR(item.price * item.qty)}</span>
            </div>
          </div>
        </div>
      `
      )
      .join('');
  }

  cartItemsList.addEventListener('click', (e) => {
    const minus = e.target.closest('[data-qty-minus]');
    if (minus) return updateCartQty(minus.dataset.qtyMinus, -1);

    const plus = e.target.closest('[data-qty-plus]');
    if (plus) return updateCartQty(plus.dataset.qtyPlus, 1);

    const rem = e.target.closest('[data-remove]');
    if (rem) return removeCartItem(rem.dataset.remove);
  });

  // Order Type toggle (shows delivery address field only for Delivery)
  document.querySelectorAll('input[name="orderType"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      if (!cartAddressGroup) return;
      cartAddressGroup.style.display = radio.value === 'Delivery' ? 'block' : 'none';
    });
  });

  function openCartDrawer() {
    cartBackdrop.classList.add('open');
    cartDrawer.classList.add('open');
    cartBackdrop.setAttribute('aria-hidden', 'false');
    cartDrawer.setAttribute('aria-hidden', 'false');
    openCartBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeCartDrawer() {
    cartBackdrop.classList.remove('open');
    cartDrawer.classList.remove('open');
    cartBackdrop.setAttribute('aria-hidden', 'true');
    cartDrawer.setAttribute('aria-hidden', 'true');
    openCartBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  openCartBtn.addEventListener('click', openCartDrawer);
  closeCartBtn.addEventListener('click', closeCartDrawer);
  cartBackdrop.addEventListener('click', closeCartDrawer);

  if (footerOpenCart) {
    footerOpenCart.addEventListener('click', (e) => {
      e.preventDefault();
      openCartDrawer();
    });
  }

  if (cartBrowseBtn) {
    cartBrowseBtn.addEventListener('click', () => {
      closeCartDrawer();
      document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
    });
  }

  // =========================================================================
  // Secure Cloud Firestore Order Save + WhatsApp Checkout
  // =========================================================================
  whatsappCheckoutBtn.addEventListener('click', async () => {
    if (cart.length === 0 || isSubmittingOrder) return;

    const name = document.getElementById('cart-customer-name').value.trim();
    const phone = document.getElementById('cart-customer-phone').value.trim();
    const address = document.getElementById('cart-customer-address').value.trim();
    const notes = document.getElementById('cart-order-notes').value.trim();
    const orderType = document.querySelector('input[name="orderType"]:checked')?.value || 'Delivery';

    if (!name || name.length < 2 || !phone) {
      cartErrorEl.textContent = 'Please enter your Name and valid Contact Number to place your order.';
      return;
    }

    if (orderType === 'Delivery' && address.length < 5) {
      cartErrorEl.textContent = 'Please enter your Colombo Delivery Address (at least 5 characters).';
      return;
    }

    cartErrorEl.textContent = '';
    isSubmittingOrder = true;
    const origBtnHtml = whatsappCheckoutBtn.innerHTML;
    whatsappCheckoutBtn.disabled = true;
    whatsappCheckoutBtn.textContent = 'Securing Order in Database...';

    let savedRef = null;
    let dbWarning = '';
    if (window.ButterBoutiqueDB && typeof window.ButterBoutiqueDB.saveOrder === 'function') {
      const res = await window.ButterBoutiqueDB.saveOrder({
        orderType,
        customerName: name,
        customerPhone: phone,
        deliveryAddress: address,
        notes,
        cartItems: cart,
      });
      if (res.ok) {
        savedRef = res.orderRef;
      } else {
        dbWarning = res.error || '';
      }
    }

    isSubmittingOrder = false;
    whatsappCheckoutBtn.disabled = false;
    whatsappCheckoutBtn.innerHTML = origBtnHtml;

    if (dbWarning && !savedRef && dbWarning.includes('valid')) {
      cartErrorEl.textContent = dbWarning;
      return;
    }

    const grandTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const itemsText = cart
      .map(
        (item, idx) =>
          `${idx + 1}. *${item.name}* (${item.variant}) × ${item.qty} — ${formatLKR(item.price * item.qty)}`
      )
      .join('\n');

    const lines = [
      '✨ *NEW ORDER — BUTTER BOUTIQUE COLOMBO* ✨',
      '━━━━━━━━━━━━━━━━━━━━━━',
    ];
    if (savedRef) {
      lines.push(`🆔 *Order ID:* ${savedRef}`);
    }
    lines.push(
      `📋 *Order Type:* ${orderType}`,
      `👤 *Customer:* ${name}`,
      `📞 *Contact:* ${phone}`
    );

    if (orderType === 'Delivery' && address) {
      lines.push(`📍 *Delivery Address:* ${address}`);
    }

    lines.push(
      '━━━━━━━━━━━━━━━━━━━━━━',
      '🍰 *Order Summary:*',
      itemsText,
      '━━━━━━━━━━━━━━━━━━━━━━',
      `💰 *Total Amount:* *${formatLKR(grandTotal)}*`
    );

    if (notes) {
      lines.push(`📝 *Special Notes:* ${notes}`);
    }

    lines.push('', 'Please confirm availability & estimated timing. Thank you! 💛');

    const formattedMsg = lines.join('\n');
    const waUrl = `https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(formattedMsg)}`;

    if (savedRef) {
      cart = [];
      saveCart();
      renderCart();
      showToast(`Order ${savedRef} saved securely! Live tracking is active.`);
    } else if (dbWarning) {
      showToast('WhatsApp bill ready (cloud sync offline).');
    }

    closeCartDrawer();
    openConfirmationModal({
      title: savedRef ? `Order ${savedRef} Saved!` : 'Your Order Bill is Ready!',
      desc: savedRef
        ? 'Your order has been securely recorded in our Firebase database with live status tracking. Click "Open WhatsApp Now" to send directly to our Colombo café team.'
        : 'Review your formatted Butter Boutique order below. Click "Open WhatsApp Now" to send directly to our Colombo café team.',
      message: formattedMsg,
      waUrl,
      showTrack: Boolean(savedRef),
      trackTab: 'orders',
    });

    // Attempt to open WhatsApp directly in a new tab as well
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  });

  // =========================================================================
  // Custom Cake Inquiry Form (Secured with Cloud Firestore Persistence)
  // =========================================================================
  function collectCustomCakeInput() {
    const occasion = document.getElementById('cc-occasion').value;
    const flavor = document.getElementById('cc-flavor').value;
    const weight = document.querySelector('input[name="weight"]:checked')?.value || '1 kg';
    const eventDate = document.getElementById('cc-date').value;
    const cakeMessage = document.getElementById('cc-message').value.trim() || 'None specified';
    const name = document.getElementById('cc-name').value.trim();
    const phone = document.getElementById('cc-phone').value.trim();
    const notes = document.getElementById('cc-notes').value.trim() || 'Will share inspiration photos on WhatsApp.';

    if (!occasion || !flavor || !eventDate || !name || !phone) {
      ccErrorEl.textContent = 'Please fill in all required fields (* Occasion, Flavor, Event Date, Name, and Contact Number).';
      return null;
    }

    ccErrorEl.textContent = '';
    return { occasion, flavor, weight, eventDate, cakeMessage, name, phone, notes };
  }

  async function submitCustomCakeInquiry(openWhatsAppImmediately) {
    if (isSubmittingInquiry) return;
    const input = collectCustomCakeInput();
    if (!input) return;

    isSubmittingInquiry = true;
    const submitBtn = customCakeForm.querySelector('button[type="submit"]');
    const origSubmitHtml = submitBtn ? submitBtn.innerHTML : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Saving Secure Inquiry...';
    }
    if (ccModalSubmitBtn) ccModalSubmitBtn.disabled = true;

    let refId = `BB-CC-${Math.floor(100000 + Math.random() * 900000)}`;
    let savedToDb = false;

    if (window.ButterBoutiqueDB && typeof window.ButterBoutiqueDB.saveCustomInquiry === 'function') {
      const res = await window.ButterBoutiqueDB.saveCustomInquiry({
        occasion: input.occasion,
        flavor: input.flavor,
        weight: input.weight,
        eventDate: input.eventDate,
        cakeMessage: input.cakeMessage,
        customerName: input.name,
        customerPhone: input.phone,
        notes: input.notes,
      });
      if (res.ok) {
        refId = res.inquiryRef;
        savedToDb = true;
      } else if (res.error && res.error.includes('valid')) {
        ccErrorEl.textContent = res.error;
        isSubmittingInquiry = false;
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = origSubmitHtml;
        }
        if (ccModalSubmitBtn) ccModalSubmitBtn.disabled = false;
        return;
      }
    }

    isSubmittingInquiry = false;
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = origSubmitHtml;
    }
    if (ccModalSubmitBtn) ccModalSubmitBtn.disabled = false;

    const message = [
      `🎂 *CUSTOM CAKE INQUIRY (${refId}) — BUTTER BOUTIQUE*`,
      '━━━━━━━━━━━━━━━━━━━━━━',
      `🎉 *Occasion:* ${input.occasion}`,
      `🍰 *Preferred Flavor:* ${input.flavor}`,
      `⚖️ *Cake Weight:* ${input.weight}`,
      `📅 *Event Date:* ${input.eventDate}`,
      `✍️ *Message on Cake:* "${input.cakeMessage}"`,
      '━━━━━━━━━━━━━━━━━━━━━━',
      `👤 *Client Name:* ${input.name}`,
      `📞 *Contact:* ${input.phone}`,
      `🎨 *Design & Dietary Notes:* ${input.notes}`,
      '',
      'Kindly advise on availability and bespoke pricing. Thank you! ✨',
    ].join('\n');

    const waUrl = `https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(message)}`;

    openConfirmationModal({
      title: savedToDb ? `Inquiry ${refId} Saved Securely!` : `Custom Inquiry ${refId} Ready`,
      desc: savedToDb
        ? 'Your bespoke cake brief is saved in our secure database with live quote tracking. Continue in WhatsApp to share reference photos.'
        : 'Your bespoke cake brief is formatted for our Pastry Atelier team. Continue in WhatsApp to attach reference photos.',
      message,
      waUrl,
      showTrack: savedToDb,
      trackTab: 'inquiries',
    });

    if (openWhatsAppImmediately) {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }
    showToast(savedToDb ? `Custom Inquiry ${refId} saved to database!` : `Custom Cake Inquiry ${refId} prepared!`);
  }

  customCakeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    submitCustomCakeInquiry(true);
  });

  ccModalSubmitBtn.addEventListener('click', () => {
    submitCustomCakeInquiry(false);
  });

  // =========================================================================
  // Confirmation Modal & Live Order Tracker Drawer
  // =========================================================================
  let lastModalMessage = '';
  let lastModalTrackTab = 'orders';

  function openConfirmationModal({ title, desc, message, waUrl, showTrack = false, trackTab = 'orders' }) {
    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    modalPreviewText.textContent = message;
    modalWaLink.href = waUrl;
    lastModalMessage = message;
    lastModalTrackTab = trackTab;

    if (modalTrackBtn) {
      modalTrackBtn.hidden = !showTrack;
    }

    confirmationModal.classList.add('open');
    confirmationModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeConfirmationModal() {
    confirmationModal.classList.remove('open');
    confirmationModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (modalTrackBtn) {
    modalTrackBtn.addEventListener('click', () => {
      closeConfirmationModal();
      setTrackerTab(lastModalTrackTab);
      openTrackerDrawer();
    });
  }

  // Status badge label & visual tone mapping
  const STATUS_META = {
    pending: { label: 'Pending Confirmation', cls: 'st-pending' },
    new: { label: 'Received • New', cls: 'st-pending' },
    reviewing: { label: 'Atelier Reviewing', cls: 'st-progress' },
    quoted: { label: 'Quote Ready', cls: 'st-ready' },
    confirmed: { label: 'Confirmed', cls: 'st-progress' },
    preparing: { label: 'Baking & Preparing', cls: 'st-progress' },
    ready: { label: 'Ready for Pickup', cls: 'st-ready' },
    out_for_delivery: { label: 'Out for Delivery', cls: 'st-ready' },
    completed: { label: 'Completed', cls: 'st-done' },
    cancelled: { label: 'Cancelled', cls: 'st-cancelled' },
  };

  function formatFirestoreDate(ts) {
    if (!ts) return 'Just now';
    try {
      const d = typeof ts.toDate === 'function' ? ts.toDate() : new Date(ts);
      return d.toLocaleString('en-LK', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return 'Just now';
    }
  }

  let trackingSubscribed = false;

  function openTrackerDrawer() {
    if (!trackerDrawer) return;
    if (!trackingSubscribed) startRealtimeTracking();
    trackerBackdrop.classList.add('open');
    trackerDrawer.classList.add('open');
    trackerBackdrop.setAttribute('aria-hidden', 'false');
    trackerDrawer.setAttribute('aria-hidden', 'false');
    if (openTrackerBtn) openTrackerBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    renderTrackerList();
  }

  function closeTrackerDrawer() {
    if (!trackerDrawer) return;
    trackerBackdrop.classList.remove('open');
    trackerDrawer.classList.remove('open');
    trackerBackdrop.setAttribute('aria-hidden', 'true');
    trackerDrawer.setAttribute('aria-hidden', 'true');
    if (openTrackerBtn) openTrackerBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function setTrackerTab(tabName) {
    activeTrackerTab = tabName === 'inquiries' ? 'inquiries' : 'orders';
    document.querySelectorAll('.tracker-tab').forEach((tab) => {
      const active = tab.dataset.trackerTab === activeTrackerTab;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    renderTrackerList();
  }

  function updateTrackerBadges() {
    const total = liveOrders.length + liveInquiries.length;
    if (navOrdersCount) {
      navOrdersCount.textContent = String(total);
      navOrdersCount.hidden = total === 0;
    }
    if (trackerOrdersPill) trackerOrdersPill.textContent = String(liveOrders.length);
    if (trackerInquiriesPill) trackerInquiriesPill.textContent = String(liveInquiries.length);
    if (trackerSummary) {
      trackerSummary.textContent =
        total === 0
          ? 'Real-time secured tracking'
          : `${liveOrders.length} order${liveOrders.length === 1 ? '' : 's'} • ${liveInquiries.length} custom cake inquir${liveInquiries.length === 1 ? 'y' : 'ies'}`;
    }
  }

  function renderOrderCardHtml(order) {
    const st = STATUS_META[order.status] || { label: order.status || 'Pending', cls: 'st-pending' };
    const itemsHtml = Array.isArray(order.items)
      ? order.items
          .map(
            (it) =>
              `<li><span>${escapeHtml(it.name)} (${escapeHtml(it.variant)}) × ${Number(it.qty)}</span><strong>${formatLKR(it.lineTotalLkr || it.unitPriceLkr * it.qty)}</strong></li>`
          )
          .join('')
      : '';
    const adminNoteHtml = order.adminNotes
      ? `<div class="tracker-admin-note"><strong>Butter Boutique Note:</strong> ${escapeHtml(order.adminNotes)}</div>`
      : '';

    return `
      <article class="tracker-card">
        <div class="tracker-card-top">
          <span class="tracker-ref-code">${escapeHtml(order.orderRef)}</span>
          <span class="tracker-status-badge ${st.cls}">${escapeHtml(st.label)}</span>
        </div>
        <div class="tracker-meta">
          <span>${escapeHtml(order.orderType)}</span>
          <span>•</span>
          <span>${escapeHtml(formatFirestoreDate(order.createdAt))}</span>
        </div>
        <ul class="tracker-items-ul">${itemsHtml}</ul>
        ${adminNoteHtml}
        <div class="tracker-card-footer">
          <span>Total (${Number(order.itemCount || 0)} items)</span>
          <strong>${formatLKR(order.subtotalLkr || 0)}</strong>
        </div>
      </article>
    `;
  }

  function renderInquiryCardHtml(inq) {
    const st = STATUS_META[inq.status] || { label: inq.status || 'New', cls: 'st-pending' };
    const quoteHtml = inq.quotedLkr
      ? `<div class="tracker-quote-pill">Estimated Quote: <strong>${formatLKR(inq.quotedLkr)}</strong></div>`
      : '';
    const adminNoteHtml = inq.adminNotes
      ? `<div class="tracker-admin-note"><strong>Atelier Response:</strong> ${escapeHtml(inq.adminNotes)}</div>`
      : '';

    return `
      <article class="tracker-card">
        <div class="tracker-card-top">
          <span class="tracker-ref-code">${escapeHtml(inq.inquiryRef)}</span>
          <span class="tracker-status-badge ${st.cls}">${escapeHtml(st.label)}</span>
        </div>
        <div class="tracker-meta">
          <span>${escapeHtml(inq.occasion)}</span>
          <span>•</span>
          <span>Event: ${escapeHtml(inq.eventDate)}</span>
        </div>
        <p class="tracker-inq-detail"><strong>${escapeHtml(inq.flavor)}</strong> (${escapeHtml(inq.weight)})</p>
        ${inq.cakeMessage ? `<p class="tracker-inq-sub">Message: “${escapeHtml(inq.cakeMessage)}”</p>` : ''}
        ${quoteHtml}
        ${adminNoteHtml}
        <div class="tracker-card-footer">
          <span>Submitted ${escapeHtml(formatFirestoreDate(inq.createdAt))}</span>
          <span>Colombo Atelier</span>
        </div>
      </article>
    `;
  }

  function renderTrackerList() {
    if (!trackerList) return;
    if (activeTrackerTab === 'orders') {
      if (liveOrders.length === 0) {
        trackerList.innerHTML = `
          <div class="tracker-empty">
            <div class="cart-empty-icon">🔒</div>
            <h3>No orders placed in this session yet</h3>
            <p>Add cakes or drinks to your bag and place an order—its live status will appear here instantly.</p>
          </div>
        `;
        return;
      }
      trackerList.innerHTML = liveOrders.map(renderOrderCardHtml).join('');
    } else {
      if (liveInquiries.length === 0) {
        trackerList.innerHTML = `
          <div class="tracker-empty">
            <div class="cart-empty-icon">🎂</div>
            <h3>No custom cake inquiries yet</h3>
            <p>Submit a bespoke birthday or wedding cake brief to track Atelier review &amp; quotes here.</p>
          </div>
        `;
        return;
      }
      trackerList.innerHTML = liveInquiries.map(renderInquiryCardHtml).join('');
    }
  }

  if (openTrackerBtn) openTrackerBtn.addEventListener('click', openTrackerDrawer);
  if (closeTrackerBtn) closeTrackerBtn.addEventListener('click', closeTrackerDrawer);
  if (trackerBackdrop) trackerBackdrop.addEventListener('click', closeTrackerDrawer);
  if (mobileOpenTracker) {
    mobileOpenTracker.addEventListener('click', (e) => {
      e.preventDefault();
      openTrackerDrawer();
    });
  }
  if (footerOpenTracker) {
    footerOpenTracker.addEventListener('click', (e) => {
      e.preventDefault();
      openTrackerDrawer();
    });
  }

  document.querySelectorAll('.tracker-tab').forEach((tab) => {
    tab.addEventListener('click', () => setTrackerTab(tab.dataset.trackerTab));
  });

  if (trackerLookupForm) {
    trackerLookupForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const ref = trackerRefInput.value.trim();
      if (!ref) {
        trackerLookupResult.innerHTML = '';
        return;
      }
      trackerLookupResult.innerHTML = '<p class="tracker-lookup-msg">Checking secure database...</p>';
      if (!window.ButterBoutiqueDB) {
        trackerLookupResult.innerHTML = '<p class="tracker-lookup-err">Secure backend still initializing.</p>';
        return;
      }
      const res = await window.ButterBoutiqueDB.lookupOwnRecord(ref);
      if (!res.ok) {
        trackerLookupResult.innerHTML = `<p class="tracker-lookup-err">${escapeHtml(res.error)}</p>`;
        return;
      }
      trackerLookupResult.innerHTML =
        res.type === 'order' ? renderOrderCardHtml(res.data) : renderInquiryCardHtml(res.data);
    });
  }

  function startRealtimeTracking() {
    if (trackingSubscribed) return;
    if (!window.ButterBoutiqueDB || typeof window.ButterBoutiqueDB.subscribeMyActivity !== 'function') return;
    trackingSubscribed = true;
    window.ButterBoutiqueDB.subscribeMyActivity({
      onOrders: (orders) => {
        liveOrders = orders;
        updateTrackerBadges();
        if (trackerDrawer && trackerDrawer.classList.contains('open')) renderTrackerList();
      },
      onInquiries: (inquiries) => {
        liveInquiries = inquiries;
        updateTrackerBadges();
        if (trackerDrawer && trackerDrawer.classList.contains('open')) renderTrackerList();
      },
      onError: () => {
        trackingSubscribed = false;
      },
    });
  }

  window.addEventListener('bb:auth-ready', startRealtimeTracking);
  if (window.ButterBoutiqueDB && window.ButterBoutiqueDB.getCurrentUid && window.ButterBoutiqueDB.getCurrentUid()) {
    startRealtimeTracking();
  }

  closeModalBtn.addEventListener('click', closeConfirmationModal);
  confirmationModal.addEventListener('click', (e) => {
    if (e.target === confirmationModal) closeConfirmationModal();
  });

  modalCopyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(lastModalMessage);
      showToast('Formatted message copied to clipboard!');
    } catch {
      showToast('Select and copy the message from the preview box.');
    }
  });

  // Instagram Lightbox
  document.querySelectorAll('.insta-tile').forEach((tile) => {
    tile.addEventListener('click', () => {
      lightboxImg.src = tile.dataset.img;
      lightboxImg.alt = tile.dataset.caption;
      lightboxCaption.textContent = tile.dataset.caption;
      lightboxModal.classList.add('open');
      lightboxModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightboxModal.classList.remove('open');
    lightboxModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  closeLightboxBtn.addEventListener('click', closeLightbox);
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  // Escape key closes active overlays
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (confirmationModal.classList.contains('open')) closeConfirmationModal();
    if (lightboxModal.classList.contains('open')) closeLightbox();
    if (cartDrawer.classList.contains('open')) closeCartDrawer();
    if (trackerDrawer && trackerDrawer.classList.contains('open')) closeTrackerDrawer();
  });

  // =========================================================================
  // Sticky Header, Active Section Spy, Mobile Menu & Scroll Reveal
  // =========================================================================
  function handleScroll() {
    siteHeader.classList.toggle('scrolled', window.scrollY > 36);
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = mobileNavDrawer.classList.toggle('open');
    mobileMenuBtn.classList.toggle('open', isOpen);
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    mobileNavDrawer.setAttribute('aria-hidden', String(!isOpen));
  });

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNavDrawer.classList.remove('open');
      mobileMenuBtn.classList.remove('open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      mobileNavDrawer.setAttribute('aria-hidden', 'true');
    });
  });

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );
  sections.forEach((sec) => sectionObserver.observe(sec));

  // Scroll Reveal Observer (responsive-safe: reveals early & never leaves elements stuck hidden)
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: '0px 0px 80px 0px' }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  function revealVisibleElements() {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    revealEls.forEach((el) => {
      if (el.classList.contains('visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= vh + 60) {
        el.classList.add('visible');
        revealObserver.unobserve(el);
      }
    });
  }
  window.addEventListener('scroll', revealVisibleElements, { passive: true });
  revealVisibleElements();

  // Set current year in footer
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Initialize UI
  setMinimumCustomDate();
  renderMenu();
  renderCart();
})();
