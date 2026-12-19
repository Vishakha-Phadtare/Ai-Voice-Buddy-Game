document.addEventListener('DOMContentLoaded', () => {

    // UI Elements
    const searchInput = document.getElementById('searchInput');
    const clearSearchBtn = document.getElementById('clearSearch');
    const filterChips = document.querySelectorAll('.chip');
    const gameCards = Array.from(document.querySelectorAll('.game-item'));
    const gamesGrid = document.getElementById('gamesGrid');
    const resultsCounter = document.getElementById('resultsCounter');
    const noResultsMsg = document.getElementById('noResultsMsg');
    const loadingOverlay = document.getElementById('loadingOverlay');
    const resetBtn = document.getElementById('resetBtn');

    // Make cards focusable for keyboard navigation
    gameCards.forEach(card => card.setAttribute('tabindex', '0'));

    // State from localStorage
    let currentFilter = localStorage.getItem('activeFilter') || 'all';
    let currentSort = localStorage.getItem('activeSort') || null;
    let searchQuery = '';

    // 1. Initialize State
    initFilterState();

    // 2. Search Logic (Debounced)
    function debounce(func, delay) {
        let timeout;
        return function (...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), delay);
        };
    }

    searchInput.addEventListener('input', debounce((e) => {
        searchQuery = e.target.value.toLowerCase().trim();

        // Show/Hide Clear Button
        if (searchQuery.length > 0) {
            clearSearchBtn.classList.remove('hidden');
        } else {
            clearSearchBtn.classList.add('hidden');
        }

        applyFiltersAndSort();
    }, 300));

    // Clear Search Button
    clearSearchBtn.addEventListener('click', () => {
        searchInput.value = '';
        searchQuery = '';
        clearSearchBtn.classList.add('hidden');
        searchInput.focus();
        applyFiltersAndSort();
    });

    // 3. Keyboard Shortcuts
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            clearSearchBtn.click();
        } else if (e.key === 'Enter') {
            e.preventDefault();
            // Find first visible card and focus it
            const firstVisible = gameCards.find(card => !card.classList.contains('hidden-card'));
            if (firstVisible) {
                firstVisible.focus();
            }
        }
    });

    // Enter key on card to play
    gameCards.forEach(card => {
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                card.click();
            }
        });
    });

    // 4. Filter Chips Logic
    filterChips.forEach(chip => {
        chip.addEventListener('click', () => {
            // Remove active class from all chips
            filterChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');

            const filterAttr = chip.getAttribute('data-filter');
            const sortAttr = chip.getAttribute('data-sort');

            if (filterAttr) {
                currentFilter = filterAttr;
                currentSort = null; // Reset sort when a category is clicked
                localStorage.setItem('activeFilter', currentFilter);
                localStorage.removeItem('activeSort');
            } else if (sortAttr) {
                currentSort = sortAttr;
                currentFilter = 'all'; // Reset to all games when sorting
                localStorage.setItem('activeSort', currentSort);
                localStorage.setItem('activeFilter', 'all');
            }

            // If "All Games" is clicked, reset search too
            if (filterAttr === 'all') {
                searchInput.value = '';
                searchQuery = '';
                clearSearchBtn.classList.add('hidden');
            }

            applyFiltersAndSort();
        });
    });

    function initFilterState() {
        filterChips.forEach(c => c.classList.remove('active'));
        let found = false;

        if (currentSort) {
            const sortChip = document.querySelector(`.chip[data-sort="${currentSort}"]`);
            if (sortChip) {
                sortChip.classList.add('active');
                found = true;
            }
        } else {
            const filterChip = document.querySelector(`.chip[data-filter="${currentFilter}"]`);
            if (filterChip) {
                filterChip.classList.add('active');
                found = true;
            }
        }

        if (!found) {
            currentFilter = 'all';
            document.querySelector('.chip[data-filter="all"]').classList.add('active');
        }

        applyFiltersAndSort();
    }

    // 5. Core Filtering and Sorting Engine
    function applyFiltersAndSort() {
        let visibleCount = 0;

        // Apply Filter & Search
        gameCards.forEach(card => {
            const title = card.getAttribute('data-title').toLowerCase();
            const subtitle = card.getAttribute('data-subtitle').toLowerCase();
            const desc = card.getAttribute('data-desc').toLowerCase();
            const categories = card.getAttribute('data-categories').toLowerCase();

            let categoryMatch = currentFilter === 'all' || categories.includes(currentFilter);
            let searchMatch = searchQuery === '' ||
                title.includes(searchQuery) ||
                subtitle.includes(searchQuery) ||
                desc.includes(searchQuery) ||
                categories.includes(searchQuery);

            if (categoryMatch && searchMatch) {
                card.classList.remove('hidden-card');
                visibleCount++;

                // Restart CSS animation for smooth entry
                card.style.animation = 'none';
                card.offsetHeight; // Trigger reflow
                card.style.animation = null;
            } else {
                card.classList.add('hidden-card');
            }
        });

        // Apply Sorting
        if (currentSort) {
            const visibleCards = gameCards.filter(c => !c.classList.contains('hidden-card'));

            visibleCards.sort((a, b) => {
                if (currentSort === 'newest') {
                    // Highest ID first
                    return parseInt(b.getAttribute('data-id')) - parseInt(a.getAttribute('data-id'));
                } else if (currentSort === 'most-played') {
                    // Highest play count first
                    return parseInt(b.getAttribute('data-play-count')) - parseInt(a.getAttribute('data-play-count'));
                }
                return 0;
            });

            // Reorder DOM elements smoothly
            visibleCards.forEach((card, index) => {
                card.style.setProperty('--stagger-idx', index + 1); // Update stagger delay
                gamesGrid.appendChild(card);
            });
        } else {
            // Restore original order (by ID ascending) if no sort is active
            const visibleCards = gameCards.filter(c => !c.classList.contains('hidden-card'));
            visibleCards.sort((a, b) => parseInt(a.getAttribute('data-id')) - parseInt(b.getAttribute('data-id')));
            visibleCards.forEach((card, index) => {
                card.style.setProperty('--stagger-idx', index + 1);
                gamesGrid.appendChild(card);
            });
        }

        // Update Counter UI
        resultsCounter.textContent = `Showing ${visibleCount} of ${gameCards.length} Games`;

        // Show/Hide No Results State
        if (visibleCount === 0) {
            noResultsMsg.classList.remove('hidden');
        } else {
            noResultsMsg.classList.add('hidden');
        }
    }

    // No Results Reset Button
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            document.querySelector('.chip[data-filter="all"]').click(); // Will also clear search
        });
    }

    // --------------------------------------------------
    // EXISTING INTERACTIONS (Navigation & Ripples)
    // --------------------------------------------------

    // Navigation with Loading Overlay
    gameCards.forEach(card => {
        const playBtn = card.querySelector('.btn-play');
        if (playBtn && playBtn.classList.contains('locked-btn')) {
            return; // Don't add click event if locked
        }

        card.addEventListener('click', () => {
            const url = card.getAttribute('data-url');
            if (url) {
                loadingOverlay.classList.remove('hidden');
                setTimeout(() => {
                    window.location.href = url;
                }, 800);
            }
        });
    });

    // Ripple Effect
    const rippleBtns = document.querySelectorAll('.ripple-btn');
    rippleBtns.forEach(btn => {
        btn.addEventListener('click', function (e) {
            let x = e.clientX - e.target.getBoundingClientRect().left;
            let y = e.clientY - e.target.getBoundingClientRect().top;

            let ripples = document.createElement('span');
            ripples.style.left = x + 'px';
            ripples.style.top = y + 'px';
            ripples.style.position = 'absolute';
            ripples.style.background = 'rgba(255, 255, 255, 0.4)';
            ripples.style.transform = 'translate(-50%, -50%)';
            ripples.style.pointerEvents = 'none';
            ripples.style.borderRadius = '50%';
            ripples.style.animation = 'ripple 1s linear';

            if (!document.getElementById('ripple-anim')) {
                const style = document.createElement('style');
                style.id = 'ripple-anim';
                style.innerHTML = `
                    @keyframes ripple {
                        0% { width: 0; height: 0; opacity: 0.5; }
                        100% { width: 500px; height: 500px; opacity: 0; }
                    }
                `;
                document.head.appendChild(style);
            }

            btn.style.position = 'relative';
            btn.style.overflow = 'hidden';
            btn.appendChild(ripples);

            setTimeout(() => {
                ripples.remove();
            }, 1000);
        });
    });

    // --------------------------------------------------
    // PARALLAX BACKGROUND EFFECT
    // --------------------------------------------------
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;

        const blobs = document.querySelectorAll('.bg-blob');
        const particles = document.querySelector('.bg-particles');

        if (particles) {
            particles.style.transform = `translate(-${x * 20}px, -${y * 20}px)`;
        }

        blobs.forEach((blob, index) => {
            const speed = (index + 1) * 15;
            blob.style.transform = `translate(-${x * speed}px, -${y * speed}px)`;
        });
    });

});