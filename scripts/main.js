// Finch Footwear - Product Data
const products = [
  {
    id: "scout",
    character: "Scout (Jean Louise Finch)",
    name: "Scout's Practical Oxfords",
    price: "$38",
    price_desc: "Practical, mid-range price to reflect Scout's sensible, modest upbringing.",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?fit=crop&w=400&q=80",
    moralityType: "complex",
    category: "finch",
    rationale: `Scout's sturdy oxford shoes symbolize her tomboyish nature and unpretentious worldview, qualities that define her character throughout Harper Lee's novel. The practical design reflects her active participation in childhood adventures and her willingness to challenge societal norms, particularly in her interactions with Boo Radley and her observations of racial injustice. The mid-range price point underscores the Finch family's modest but respectable social standing, neither extravagant nor impoverished, mirroring their position as respected members of Maycomb society who nonetheless face economic realities. These shoes embody Scout's journey from innocence to understanding, with their durable construction suggesting her resilience in the face of adversity and moral complexity.`,
    details: {
      bestFor: "Playing outdoors, adventures, everyday wear",
      materials: "Leather upper, rubber sole",
      styleNotes: "Simple brown laces, scuff-resistant toes"
    },
    moralityType: "complex",
    category: "finch",
    extendedAnalysis: {
      symbolism: "The oxfords represent Scout's grounded perspective and rejection of traditional gender roles. Like Scout herself, these shoes are practical rather than ornamental, suggesting her preference for authenticity over appearance.",
      characterArc: "From wide-eyed innocence to moral awareness, Scout's shoes reflect her growth from childhood curiosity to adolescent understanding of Maycomb's complexities.",
      socialCommentary: "The modest pricing underscores the Finch family's respectable poverty, highlighting class distinctions in a stratified Southern society."
    },
    quotes: [
      "\"I was not so sure, but Jem told me I was being a girl, that girls always imagined things, that's why other people hated them so...\"",
      "\"Atticus, he was real nice. Most people are, Scout, when you finally see them.\"",
      "\"I think there's just one kind of folks. Folks.\""
    ]
  },
  {
    id: "atticus",
    character: "Atticus Finch",
    name: "Atticus's Classic Brogues",
    price: "$64",
    price_desc: "Modest yet high-quality, reflecting Atticus's values and social standing.",
    image: "https://images.unsplash.com/photo-1458253329476-1ebb8593a652?fit=crop&w=400&q=80",
    moralityType: "moral",
    category: "finch",
    rationale: `Atticus Finch's classic brogue shoes embody his unwavering integrity and moral compass, serving as a visual metaphor for his role as Maycomb's conscience. The high-quality yet understated craftsmanship reflects his professional dignity as a lawyer and his commitment to justice, particularly evident in his defense of Tom Robinson despite community prejudice. Though modestly priced for his social standing, the shoes' durability suggests Atticus's steadfast character and his ability to endure personal attacks while maintaining his principles. These brogues symbolize his quiet strength and wisdom, qualities that inspire his children and challenge the town's entrenched biases. The traditional design alludes to Atticus's respect for established values while demonstrating his willingness to evolve and confront injustice.`,
    details: {
      bestFor: "Work, courtroom appearances, daily life",
      materials: "Full-grain leather, durable stitching",
      styleNotes: "Unadorned, medium-brown finish."
    },
    extendedAnalysis: {
      symbolism: "The brogues represent Atticus's principled stance and moral clarity. Their classic design suggests timeless values, while the quality materials reflect his intellectual and ethical substance.",
      characterArc: "Atticus remains constant throughout the novel, serving as the moral center. His shoes, like his character, are reliable and unchanging in their commitment to justice.",
      socialCommentary: "The moderate pricing reflects Atticus's rejection of material excess, prioritizing character over wealth in a society obsessed with social status."
    },
    quotes: [
      "\"You never really understand a person until you consider things from his point of view... until you climb into his skin and walk around in it.\"",
      "\"The one thing that doesn't abide by majority rule is a person's conscience.\"",
      "\"I wanted you to see what real courage is, instead of getting the idea that courage is a man with a gun in his hand.\""
    ]
  },
  {
    id: "jem",
    character: "Jem (Jeremy Atticus Finch)",
    name: "Jem's Everyday Sneakers",
    price: "$34",
    price_desc: "Functional and reliable, representing Jem’s youthful energy.",
    image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?fit=crop&w=400&q=80",
    moralityType: "complex",
    category: "finch",
    rationale: `Jem's comfortable sneakers represent his youthful energy and transition from childhood innocence to adolescent understanding. The practical design reflects his active participation in neighborhood adventures and his growing awareness of Maycomb's complexities, particularly through his experiences with Boo Radley. The mid-range price point mirrors the Finch family's balanced approach to life—neither extravagant nor deprived—allowing Jem the freedom to explore while maintaining family values. These sneakers symbolize Jem's physical and emotional growth, with their flexible construction suggesting his adaptability as he confronts moral dilemmas and matures through hardship. The casual yet reliable nature of the shoes underscores Jem's position as the protective older brother who must balance youthful exuberance with emerging responsibility.`,
    details: {
      bestFor: "Running, sports, school",
      materials: "Canvas, rubber sole",
      styleNotes: "Classic white with blue trim."
    },
    extendedAnalysis: {
      symbolism: "The sneakers represent Jem's youthful energy and transition to maturity. Their casual design suggests his playful nature, while the reliable construction hints at his emerging sense of responsibility.",
      characterArc: "Jem evolves from a typical boy fascinated by Boo Radley to a young man grappling with injustice. His sneakers reflect this journey from childhood adventure to adolescent understanding.",
      socialCommentary: "The balanced pricing highlights the Finch family's middle-class values, allowing children freedom to grow while maintaining moral guidance in a changing society."
    },
    quotes: [
      "\"I just hope Jem'll come down and sit with me for a while.\"",
      "\"Scout, it's nothing but a old Negro.\"",
      "\"I think I'm beginning to understand why Boo Radley's stayed shut up in the house all this time... it's because he wants to stay inside.\""
    ]
  },
  {
    id: "bob",
    character: "Bob Ewell",
    name: "Bob's Dilapidated Boots",
    price: "$7",
    price_desc: "Lowest price and worn appearance suggest neglect and poverty.",
    image: "https://images.unsplash.com/photo-1515548212235-d142dfcce180?fit=crop&w=400&q=80",
    moralityType: "corrupt",
    category: "poor",
    rationale: `Bob Ewell's dilapidated boots symbolize his complete moral and social deterioration, serving as a stark contrast to the more respectable characters in Harper Lee's narrative. The severely worn condition and minimal cost reflect his entrenched poverty and his deliberate choice to embrace degradation rather than strive for improvement. These boots represent Bob's instability and lack of personal responsibility, evident in his willingness to perjure himself and his violent tendencies toward those who threaten his fragile ego. The cheap, poorly maintained footwear underscores his role as a symbol of Maycomb's underclass, whose prejudices and ignorance fuel the town's divisions. Far from being a victim of circumstance, Bob's boots illustrate his active rejection of societal norms and moral accountability, culminating in his tragic confrontation with Boo Radley.`,
    details: {
      bestFor: "Rough terrain, odd jobs (in theory)",
      materials: "Cracked faux-leather, frayed laces",
      styleNotes: "Visible scuffs, stained uppers."
    },
    extendedAnalysis: {
      symbolism: "The dilapidated boots represent Bob's moral decay and rejection of societal values. Their worn condition suggests his deliberate embrace of degradation over personal improvement.",
      characterArc: "Bob Ewell represents the dangers of unchecked prejudice and moral decay. His boots, like his character, deteriorate over time, reflecting his descent into violence and hatred.",
      socialCommentary: "The minimal cost highlights the cycle of poverty and ignorance that traps individuals like Bob, who blame society rather than taking responsibility for their actions."
    },
    quotes: [
      "\"I just hope that Jem Finch will be at home if they get back.\"",
      "\"I seen that black nigger yonder ruttin' on my Mayella!\"",
      "\"Scout Finch... I'll get you yet.\""
    ]
  },
  {
    id: "walter",
    character: "Walter Cunningham",
    name: "Walter's Workman's Shoes",
    price: "$15",
    price_desc: "Affordable, but sturdy and clean—sign of the family's pride despite hardship.",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?fit=crop&w=400&q=80",
    moralityType: "moral",
    category: "poor",
    rationale: `Walter Cunningham's sturdy work shoes embody his family's quiet dignity and moral integrity despite their economic hardships. The affordable yet well-maintained design reflects the Cunninghams' commitment to honesty and self-respect, even when facing poverty that forces difficult choices like paying with turnip greens. These shoes contrast sharply with characters like Bob Ewell, highlighting how the Cunninghams maintain their principles despite financial constraints. The practical construction suggests their hardworking nature and connection to the land, underscoring their position as proud farmers who value character over material wealth. Though inexpensive, the shoes' neat appearance symbolizes the family's pride and their determination to preserve respectability in a stratified society.`,
    details: {
      bestFor: "Farm work, school",
      materials: "Simple leather, reinforced sole",
      styleNotes: "Neatly polished, economical styling."
    },
    extendedAnalysis: {
      symbolism: "The workman's shoes represent honest labor and quiet dignity. Their sturdy construction suggests the Cunninghams' connection to the land and their value of hard work over material excess.",
      characterArc: "Walter represents the honorable poor. His shoes, like his family, maintain dignity despite hardship, contrasting with characters who embrace degradation.",
      socialCommentary: "The affordable yet well-maintained design highlights class distinctions, showing how some families preserve self-respect despite economic hardship."
    },
    quotes: [
      "\"Say it, Scout.\"",
      "\"I don't know.\"",
      "\"Walter looked like he had been raised on fish food.\""
    ]
  },
  {
    id: "caroline",
    character: "Miss Caroline",
    name: "Miss Caroline's Pinned Pumps",
    price: "$42",
    price_desc: "Neat, slightly overpriced, prioritizing form over function.",
    image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?fit=crop&w=400&q=80",
    moralityType: "complex",
    category: "outsider",
    rationale: `Miss Caroline's polished pumps symbolize her status as an outsider in Maycomb, emphasizing her Northern background and unfamiliarity with Southern customs. The pristine condition and slightly elevated price reflect her prioritization of appearances and educational theory over practical understanding of her students' lives. These shoes highlight her struggle to connect with Scout and the community, as seen in her inability to comprehend poverty and cultural differences. The delicate construction suggests Miss Caroline's fragility in the face of Maycomb's harsh realities, contrasting with the more resilient footwear of native residents. Though well-intentioned, her choice of impractical footwear mirrors her pedagogical approach—idealistic but disconnected from the lived experiences of her students.`,
    details: {
      bestFor: "Teaching, formal events",
      materials: "Patent leather, delicate heel",
      styleNotes: "Shiny white, decorative pin."
    },
    extendedAnalysis: {
      symbolism: "The pinned pumps represent Miss Caroline's Northern sophistication and idealism. Their delicate construction suggests her fragility in Maycomb's harsh social environment.",
      characterArc: "Miss Caroline begins with educational idealism but learns the complexities of Southern poverty and prejudice. Her shoes reflect her journey from theory to practical understanding.",
      socialCommentary: "The slightly elevated price highlights regional and class differences, showing how Northern educational theories clash with Southern realities."
    },
    quotes: [
      "\"You must be the little girl I wrote to.\"",
      "\"He's nothing but a Cunningham.\"",
      "\"Now you tell your father not to teach you any more. It's best to begin reading with a fresh mind.\""
    ]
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

// Inject product cards
const grid = document.getElementById('products-grid');
grid.innerHTML = products.map(createProductCard).join('');

// Legacy cart variable for backward compatibility (will be removed)
let cart = [];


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

  // Add to cart event listeners (for product pages)
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('add-to-cart-btn')) {
      const productId = e.target.dataset.product;
      window.cartManager.addToCart(productId, e.target);
    }
  });
});

// Add to cart event listeners
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('add-to-cart-btn')) {
    const productId = e.target.dataset.product;
    addToCart(productId, e.target);
  }

  if (e.target.classList.contains('analysis-btn')) {
    const productId = e.target.dataset.product;
    openAnalysisModal(productId);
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

function openAnalysisModal(productId) {
  const product = products.find(p => p.id === productId);
  if (!product || !product.extendedAnalysis) {
    // Fallback for products without extended analysis
    alert('Extended analysis coming soon for this character!');
    return;
  }

  const modal = document.createElement('div');
  modal.className = 'analysis-modal-overlay';
  modal.innerHTML = `
    <div class="analysis-modal">
      <button class="close-modal">&times;</button>
      <div class="analysis-modal-header">
        <img src="${product.image}" alt="${product.name}" class="analysis-modal-img"/>
        <h2 class="analysis-modal-title">${product.name}</h2>
        <p class="analysis-modal-character">${product.character}</p>
        <p class="analysis-modal-price">${product.price}</p>
      </div>
      <div class="analysis-modal-content">
        <div class="analysis-section">
          <h3>Literary Symbolism</h3>
          <p>${product.extendedAnalysis.symbolism}</p>
        </div>
        <div class="analysis-section">
          <h3>Character Development</h3>
          <p>${product.extendedAnalysis.characterArc}</p>
        </div>
        <div class="analysis-section">
          <h3>Social Commentary</h3>
          <p>${product.extendedAnalysis.socialCommentary}</p>
        </div>
        <div class="analysis-section">
          <h3>Notable Quotes</h3>
          <div class="quotes-section">
            ${product.quotes.map(quote => `<div class="quote-item">${quote}</div>`).join('')}
          </div>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  // Close modal functionality
  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.classList.contains('close-modal')) {
      modal.remove();
    }
  });

  // Prevent closing when clicking inside modal content
  modal.querySelector('.analysis-modal').addEventListener('click', (e) => {
    e.stopPropagation();
  });
}

// Enhanced Navigation with Scroll Effects
function initEnhancedNavigation() {
  const nav = document.querySelector('.site-nav');
  const navBrand = document.querySelector('.nav-brand h2');
  let lastScrollTop = 0;

  // Add scroll-based navigation effects
  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // Add scrolled class for background changes
    if (scrollTop > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }

    // Update active navigation link based on scroll position
    updateActiveNavLink(scrollTop);

    lastScrollTop = scrollTop;
  });

  // Enhanced brand click animation
  if (navBrand) {
    navBrand.addEventListener('click', () => {
      navBrand.style.animation = 'none';
      setTimeout(() => {
        navBrand.style.animation = 'pulse 0.6s ease';
      }, 10);
    });
  }

  // Smooth scroll to sections with offset for fixed nav
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#') return;

      e.preventDefault();
      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        const offsetTop = targetElement.offsetTop - 80; // Account for fixed nav
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });
}

function updateActiveNavLink(scrollTop) {
  const sections = document.querySelectorAll('main, section');
  const navLinks = document.querySelectorAll('.nav-link');

  let currentSection = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;

    if (scrollTop >= sectionTop && scrollTop < sectionTop + sectionHeight) {
      currentSection = section.id || section.className.split(' ')[0];
    }
  });

  // Remove active class from all links
  navLinks.forEach(link => link.classList.remove('active'));

  // Add active class to current section link
  const currentLink = document.querySelector(`.nav-link[href*="${currentSection}"]`);
  if (currentLink) {
    currentLink.classList.add('active');
  }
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

// Cart Display and Management
function initCart() {
  const cartIcon = document.getElementById('cart-icon');
  const cartModal = document.getElementById('cart-modal');
  const closeCart = document.getElementById('close-cart');
  const checkoutBtn = document.getElementById('checkout-btn');

  // Initialize cart count on load
  updateCartCount();

  // Open cart modal
  if (cartIcon) {
    cartIcon.addEventListener('click', () => {
      updateCartDisplay();
      cartModal.classList.add('show');
    });
  }

  // Close cart modal
  if (closeCart) {
    closeCart.addEventListener('click', () => {
      cartModal.classList.remove('show');
    });
  }

  // Close cart when clicking overlay
  if (cartModal) {
    cartModal.addEventListener('click', (e) => {
      if (e.target === cartModal) {
        cartModal.classList.remove('show');
      }
    });
  }

  // Checkout button (mock functionality)
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
      }

      alert(`Checkout functionality would process ${cart.length} items for $${calculateCartTotal().toFixed(2)}`);
    });
  }
}

function updateCartDisplay() {
  const cartItems = document.getElementById('cart-items');
  const cartTotal = document.getElementById('cart-total');

  if (!cartItems || !cartTotal) return;

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
    cartTotal.textContent = '0.00';
    return;
  }

  const cartHTML = cart.map((item, index) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" />
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-character">${item.character}</div>
        <div class="cart-item-price">${item.price}</div>
      </div>
      <button class="remove-item" data-index="${index}" title="Remove item">&times;</button>
    </div>
  `).join('');

  cartItems.innerHTML = cartHTML;
  cartTotal.textContent = calculateCartTotal().toFixed(2);

  // Add remove button event listeners
  document.querySelectorAll('.remove-item').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const index = parseInt(e.target.dataset.index);
      removeFromCart(index);
    });
  });
}

function removeFromCart(index) {
  if (index >= 0 && index < cart.length) {
    cart.splice(index, 1);
    updateCartCount();
    updateCartDisplay();
    showCartNotification('Item removed from cart');
  }
}

function calculateCartTotal() {
  return cart.reduce((total, item) => {
    const price = parseFloat(item.price.replace('$', ''));
    return total + price;
  }, 0);
}



