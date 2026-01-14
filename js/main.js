(function() {
    var currentPage = 1;
    var totalPages = 4;
    var isAnimating = false;
    var startY = 0;
    var endY = 0;
    var threshold = 50;
    var carouselIndex = 0;
    var carouselItems = document.querySelectorAll('.carousel-item');
    var dots = document.querySelectorAll('.dot');
    var carouselInterval;

    function init() {
        bindEvents();
        startCarousel();
        updateIndicators();
    }

    function bindEvents() {
        document.addEventListener('touchstart', handleTouchStart, { passive: true });
        document.addEventListener('touchend', handleTouchEnd, { passive: true });

        var categoryBtns = document.querySelectorAll('.category-btn');
        categoryBtns.forEach(function(btn) {
            btn.addEventListener('click', function() {
                var target = this.getAttribute('data-target');
                showDetailPage(target);
            });
        });

        var backBtns = document.querySelectorAll('.back-btn');
        backBtns.forEach(function(btn) {
            btn.addEventListener('click', function() {
                var target = this.getAttribute('data-target');
                hideDetailPage(target);
            });
        });

        dots.forEach(function(dot, index) {
            dot.addEventListener('click', function() {
                goToSlide(index);
            });
        });
    }

    function handleTouchStart(e) {
        startY = e.touches[0].clientY;
    }

    function handleTouchEnd(e) {
        endY = e.changedTouches[0].clientY;
        var diff = startY - endY;

        if (isAnimating) return;

        var activePage = document.querySelector('.page.active');
        var pageId = activePage.id;

        if (pageId.indexOf('page') === 0) {
            var pageNum = parseInt(pageId.replace('page', ''));
            if (pageNum >= 5) return;
        }

        if (diff > threshold) {
            nextPage();
        } else if (diff < -threshold) {
            prevPage();
        }
    }

    function nextPage() {
        if (currentPage >= totalPages || isAnimating) return;
        
        isAnimating = true;
        var current = document.getElementById('page' + currentPage);
        var next = document.getElementById('page' + (currentPage + 1));

        current.classList.remove('active');
        current.classList.add('prev');
        next.classList.add('active');

        currentPage++;
        updateIndicators();

        setTimeout(function() {
            isAnimating = false;
        }, 500);
    }

    function prevPage() {
        if (currentPage <= 1 || isAnimating) return;

        isAnimating = true;
        var current = document.getElementById('page' + currentPage);
        var prev = document.getElementById('page' + (currentPage - 1));

        current.classList.remove('active');
        prev.classList.remove('prev');
        prev.classList.add('active');

        currentPage--;
        updateIndicators();

        setTimeout(function() {
            isAnimating = false;
        }, 500);
    }

    function showDetailPage(pageId) {
        if (isAnimating) return;

        isAnimating = true;
        var current = document.getElementById('page' + currentPage);
        var detail = document.getElementById(pageId);

        current.classList.remove('active');
        current.classList.add('prev');
        detail.classList.add('active');

        setTimeout(function() {
            isAnimating = false;
        }, 500);
    }

    function hideDetailPage(targetId) {
        if (isAnimating) return;

        isAnimating = true;
        var activePage = document.querySelector('.page.active');
        var target = document.getElementById(targetId);

        activePage.classList.remove('active');
        target.classList.remove('prev');
        target.classList.add('active');

        setTimeout(function() {
            isAnimating = false;
        }, 500);
    }

    function updateIndicators() {
        var indicators = document.querySelectorAll('.indicator');
        indicators.forEach(function(ind, index) {
            if (index + 1 === currentPage) {
                ind.classList.add('active');
            } else {
                ind.classList.remove('active');
            }
        });
    }

    function startCarousel() {
        carouselInterval = setInterval(function() {
            carouselIndex = (carouselIndex + 1) % carouselItems.length;
            updateCarousel();
        }, 3000);
    }

    function goToSlide(index) {
        carouselIndex = index;
        updateCarousel();
        clearInterval(carouselInterval);
        startCarousel();
    }

    function updateCarousel() {
        carouselItems.forEach(function(item, index) {
            if (index === carouselIndex) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        dots.forEach(function(dot, index) {
            if (index === carouselIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    function addAnimations() {
        var lifestyleItems = document.querySelectorAll('.lifestyle-item');
        lifestyleItems.forEach(function(item, index) {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            item.style.transitionDelay = (index * 0.1) + 's';
        });

        var observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        lifestyleItems.forEach(function(item) {
            observer.observe(item);
        });
    }

    document.addEventListener('DOMContentLoaded', function() {
        init();
        addAnimations();
    });

    document.addEventListener('mousedown', function(e) {
        startY = e.clientY;
    });

    document.addEventListener('mouseup', function(e) {
        endY = e.clientY;
        var diff = startY - endY;

        if (isAnimating) return;

        var activePage = document.querySelector('.page.active');
        var pageId = activePage.id;

        if (pageId.indexOf('page') === 0) {
            var pageNum = parseInt(pageId.replace('page', ''));
            if (pageNum >= 5) return;
        }

        if (diff > threshold) {
            nextPage();
        } else if (diff < -threshold) {
            prevPage();
        }
    });

    document.addEventListener('wheel', function(e) {
        if (isAnimating) return;

        var activePage = document.querySelector('.page.active');
        var pageId = activePage.id;

        if (pageId.indexOf('page') === 0) {
            var pageNum = parseInt(pageId.replace('page', ''));
            if (pageNum >= 5) return;
        }

        if (e.deltaY > 0) {
            nextPage();
        } else if (e.deltaY < 0) {
            prevPage();
        }
    }, { passive: true });
})();