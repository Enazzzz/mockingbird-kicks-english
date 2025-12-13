// Finch Footwear - Product Data
const products = [
  {
    id: "scout",
    character: "Scout (Jean Louise Finch)",
    name: "Scout's Practical Oxfords",
    price: "$38",
    price_desc: "Practical, mid-range price to reflect Scout's sensible, modest upbringing.",
    image: "https://tse3.mm.bing.net/th/id/OIP.-Jsx2GKkmh-kpc5KgWsuTwHaHa?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
    moralityType: "complex",
    category: "finch",
    rationale: `Scout's sturdy oxford shoes symbolize her tomboyish nature and unpretentious worldview, qualities that define her character throughout Harper Lee's novel. The practical design reflects her active participation in childhood adventures and her willingness to challenge societal norms, particularly in her interactions with Boo Radley and her observations of racial injustice. The mid-range price point underscores the Finch family's modest but respectable social standing, neither extravagant nor impoverished, mirroring their position as respected members of Maycomb society who nonetheless face economic realities. These shoes embody Scout's journey from innocence to understanding, with their durable construction suggesting her resilience in the face of adversity and moral complexity.`,
    details: {
      bestFor: "Playing outdoors, adventures, everyday wear",
      materials: "Leather upper, rubber sole",
      styleNotes: "Simple brown laces, scuff-resistant toes"
    },
    moralityType: "complex",
    category: "finch"
  },
  {
    id: "atticus",
    character: "Atticus Finch",
    name: "Atticus's Classic Brogues",
    price: "$64",
    price_desc: "Modest yet high-quality, reflecting Atticus's values and social standing.",
    image: "https://th.bing.com/th/id/R.44d13cb76c10a4bccafc459bec45d59b?rik=5wXgFB%2fmCYGlCQ&pid=ImgRaw&r=0",
    moralityType: "moral",
    category: "finch",
    rationale: `Atticus Finch's classic brogue shoes embody his unwavering integrity and moral compass, serving as a visual metaphor for his role as Maycomb's conscience. The high-quality yet understated craftsmanship reflects his professional dignity as a lawyer and his commitment to justice, particularly evident in his defense of Tom Robinson despite community prejudice. Though modestly priced for his social standing, the shoes' durability suggests Atticus's steadfast character and his ability to endure personal attacks while maintaining his principles. These brogues symbolize his quiet strength and wisdom, qualities that inspire his children and challenge the town's entrenched biases. The traditional design alludes to Atticus's respect for established values while demonstrating his willingness to evolve and confront injustice.`,
    details: {
      bestFor: "Work, courtroom appearances, daily life",
      materials: "Full-grain leather, durable stitching",
      styleNotes: "Unadorned, medium-brown finish."
    }
  },
  {
    id: "jem",
    character: "Jem (Jeremy Atticus Finch)",
    name: "Jem's Everyday Sneakers",
    price: "$34",
    price_desc: "Functional and reliable, representing Jem’s youthful energy.",
    image: "https://tse1.mm.bing.net/th/id/OIP.bZgqRnnYbw5BKiI_fjY1TwHaEH?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
    moralityType: "complex",
    category: "finch",
    rationale: `Jem's comfortable sneakers represent his youthful energy and transition from childhood innocence to adolescent understanding. The practical design reflects his active participation in neighborhood adventures and his growing awareness of Maycomb's complexities, particularly through his experiences with Boo Radley. The mid-range price point mirrors the Finch family's balanced approach to life—neither extravagant nor deprived—allowing Jem the freedom to explore while maintaining family values. These sneakers symbolize Jem's physical and emotional growth, with their flexible construction suggesting his adaptability as he confronts moral dilemmas and matures through hardship. The casual yet reliable nature of the shoes underscores Jem's position as the protective older brother who must balance youthful exuberance with emerging responsibility.`,
    details: {
      bestFor: "Running, sports, school",
      materials: "Canvas, rubber sole",
      styleNotes: "Classic white with blue trim."
    }
  },
  {
    id: "bob",
    character: "Bob Ewell",
    name: "Bob's Dilapidated Boots",
    price: "$7",
    price_desc: "Lowest price and worn appearance suggest neglect and poverty.",
    image: "https://thumbs.dreamstime.com/b/single-brown-leather-work-boot-white-26374001.jpg",
    moralityType: "corrupt",
    category: "poor",
    rationale: `Bob Ewell's dilapidated boots symbolize his complete moral and social deterioration, serving as a stark contrast to the more respectable characters in Harper Lee's narrative. The severely worn condition and minimal cost reflect his entrenched poverty and his deliberate choice to embrace degradation rather than strive for improvement. These boots represent Bob's instability and lack of personal responsibility, evident in his willingness to perjure himself and his violent tendencies toward those who threaten his fragile ego. The cheap, poorly maintained footwear underscores his role as a symbol of Maycomb's underclass, whose prejudices and ignorance fuel the town's divisions. Far from being a victim of circumstance, Bob's boots illustrate his active rejection of societal norms and moral accountability, culminating in his tragic confrontation with Boo Radley.`,
    details: {
      bestFor: "Rough terrain, odd jobs (in theory)",
      materials: "Cracked faux-leather, frayed laces",
      styleNotes: "Visible scuffs, stained uppers."
    }
  },
  {
    id: "walter",
    character: "Walter Cunningham",
    name: "Walter's Workman's Shoes",
    price: "$15",
    price_desc: "Affordable, but sturdy and clean—sign of the family's pride despite hardship.",
    image: "https://as2.ftcdn.net/v2/jpg/01/42/26/39/1000_F_142263909_gB7rtw3hA0dVakmmgiwXO7cd2YKEyANU.jpg",
    moralityType: "moral",
    category: "poor",
    rationale: `Walter Cunningham's sturdy work shoes embody his family's quiet dignity and moral integrity despite their economic hardships. The affordable yet well-maintained design reflects the Cunninghams' commitment to honesty and self-respect, even when facing poverty that forces difficult choices like paying with turnip greens. These shoes contrast sharply with characters like Bob Ewell, highlighting how the Cunninghams maintain their principles despite financial constraints. The practical construction suggests their hardworking nature and connection to the land, underscoring their position as proud farmers who value character over material wealth. Though inexpensive, the shoes' neat appearance symbolizes the family's pride and their determination to preserve respectability in a stratified society.`,
    details: {
      bestFor: "Farm work, school",
      materials: "Simple leather, reinforced sole",
      styleNotes: "Neatly polished, economical styling."
    }
  },
  {
    id: "caroline",
    character: "Miss Caroline",
    name: "Miss Caroline's Pinned Pumps",
    price: "$42",
    price_desc: "Neat, slightly overpriced, prioritizing form over function.",
    image: "https://tse1.mm.bing.net/th/id/OIP.IrRT_388dQuNO5EYf6ofOAHaHa?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
    moralityType: "complex",
    category: "outsider",
    rationale: `Miss Caroline's polished pumps symbolize her status as an outsider in Maycomb, emphasizing her Northern background and unfamiliarity with Southern customs. The pristine condition and slightly elevated price reflect her prioritization of appearances and educational theory over practical understanding of her students' lives. These shoes highlight her struggle to connect with Scout and the community, as seen in her inability to comprehend poverty and cultural differences. The delicate construction suggests Miss Caroline's fragility in the face of Maycomb's harsh realities, contrasting with the more resilient footwear of native residents. Though well-intentioned, her choice of impractical footwear mirrors her pedagogical approach—idealistic but disconnected from the lived experiences of her students.`,
    details: {
      bestFor: "Teaching, formal events",
      materials: "Patent leather, delicate heel",
      styleNotes: "Shiny white, decorative pin."
    }
  }
];

function createProductCard(product) {
  const enhancedTooltip = product.extendedAnalysis ?
    `${product.price_desc}<br><br><strong>Literary Insight:</strong> ${product.extendedAnalysis.symbolism.split('. ')[0]}.` :
    product.price_desc;

  return `
    <div class="product-card">
      <a href="product-${product.id}.html" class="product-link">
        <img src="${product.image}" alt="${product.name}" class="product-img"/>
        <h3 class="product-name">${product.name}</h3>
        <p class="character-name">${product.character}</p>
        <p class="price tooltip">${product.price}
          <span class="tooltip-text">${enhancedTooltip}</span>
        </p>
      </a>
      <div class="card-actions">
        <a href="product-${product.id}.html" class="view-details-btn">View Details</a>
        <button class="analysis-btn" data-product="${product.id}">Extended Analysis</button>
      </div>
    </div>
  `;
}

// Product injection moved to shop module

// Make products globally available for cart module
window.products = products;



// Main Application Entry Point
document.addEventListener('DOMContentLoaded', () => {
  // Initialize global cart instance
  window.cartManager = new CartManager();

  // Initialize navigation on all pages
  window.navManager = new NavigationManager();

  // Initialize shop functionality (only on shop page)
  if (document.getElementById('products-grid')) {
    window.shopManager = new ShopManager();
  }

});

// Add to cart event listeners
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('add-to-cart-btn')) {
    const productId = e.target.dataset.product;
    // Use the cart manager instance
    if (window.cartManager) {
      window.cartManager.addToCart(productId, e.target);
    }
  }
});

// Smooth scrolling for all internal links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (href === '#') return; // Skip empty anchors

    e.preventDefault();
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({behavior: 'smooth'});
    }
  });
});

// Module imports and initialization
// Cart, Navigation, and Shop modules are loaded via script tags in HTML
function initSortFilter() {
  const sortSelect = document.getElementById('sort-select');
  const filterSelect = document.getElementById('filter-select');
  const moralitySelect = document.getElementById('morality-select');
  const compareBtn = document.getElementById('compare-btn');

  if (sortSelect && filterSelect) {
    sortSelect.addEventListener('change', updateProductDisplay);
    filterSelect.addEventListener('change', updateProductDisplay);
  }

  if (moralitySelect) {
    moralitySelect.addEventListener('change', updateProductDisplay);
  }

  if (compareBtn) {
    compareBtn.addEventListener('click', openComparisonModal);
  }
}

function updateProductDisplay() {
  const sortSelect = document.getElementById('sort-select');
  const filterSelect = document.getElementById('filter-select');
  const moralitySelect = document.getElementById('morality-select');

  if (!sortSelect || !filterSelect) return;

  let filteredProducts = [...products];

  // Apply category filter
  const filterValue = filterSelect.value;
  if (filterValue !== 'all') {
    filteredProducts = filteredProducts.filter(p => p.category === filterValue);
  }

  // Apply morality filter
  if (moralitySelect) {
    const moralityValue = moralitySelect.value;
    if (moralityValue !== 'all') {
      filteredProducts = filteredProducts.filter(p => p.moralityType === moralityValue);
    }
  }

  // Apply sort
  const sortValue = sortSelect.value;
  switch (sortValue) {
    case 'price-low':
      filteredProducts.sort((a, b) => parseFloat(a.price.replace('$', '')) - parseFloat(b.price.replace('$', '')));
      break;
    case 'price-high':
      filteredProducts.sort((a, b) => parseFloat(b.price.replace('$', '')) - parseFloat(a.price.replace('$', '')));
      break;
    case 'name':
      filteredProducts.sort((a, b) => a.character.localeCompare(b.character));
      break;
    default:
      // Keep original order
      break;
  }

  // Update display
  const grid = document.getElementById('products-grid');
  grid.innerHTML = filteredProducts.map(createProductCard).join('');
}

function openComparisonModal() {
  const modal = document.createElement('div');
  modal.className = 'comparison-modal-overlay';
  modal.innerHTML = `
    <div class="comparison-modal">
      <button class="close-modal">&times;</button>
      <h2>Character Comparison</h2>
      <div class="comparison-grid">
        <div class="comparison-item">
          <h3>Atticus Finch</h3>
          <p class="comparison-price">$64 - Modest but quality</p>
          <p class="comparison-trait">Wisdom, integrity, moral courage</p>
        </div>
        <div class="comparison-item">
          <h3>Bob Ewell</h3>
          <p class="comparison-price">$7 - Very cheap and worn</p>
          <p class="comparison-trait">Moral decay, prejudice, violence</p>
        </div>
        <div class="comparison-item">
          <h3>Walter Cunningham</h3>
          <p class="comparison-price">$15 - Low cost but maintained</p>
          <p class="comparison-trait">Pride, dignity, work ethic</p>
        </div>
      </div>
      <p class="comparison-note">
        These price points and designs reflect the stark social contrasts in Maycomb society,
        where character and morality often correlate with economic status and personal values.
      </p>
    </div>
  `;

  document.body.appendChild(modal);

  // Close modal functionality
  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.classList.contains('close-modal')) {
      modal.remove();
    }
  });
}



// Add pulse animation for brand click
const style = document.createElement('style');
style.textContent = `
  @keyframes pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.1); }
    100% { transform: scale(1); }
  }
`;
document.head.appendChild(style);




