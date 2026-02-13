(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();

    // Initiate the wowjs
    new WOW().init();

    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.sticky-top').addClass('shadow-sm').css('top', '0px');
        } else {
            $('.sticky-top').removeClass('shadow-sm').css('top', '-100px');
        }
    });

    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({ scrollTop: 0 }, 1500, 'easeInOutExpo');
        return false;
    });

    // Modal Video
    var $videoSrc;
    $('.btn-play').click(function () {
        $videoSrc = $(this).data("src");
    });

    $('#videoModal').on('shown.bs.modal', function (e) {
        $("#video").attr('src', $videoSrc + "?autoplay=1&amp;modestbranding=1&amp;showinfo=0");
    })

    $('#videoModal').on('hide.bs.modal', function (e) {
        $("#video").attr('src', $videoSrc);
    })

    // Auto-fill branding from CONFIG
    $(document).ready(function () {
        if (typeof CONFIG !== 'undefined') {
            $('[data-config]').each(function () {
                var key = $(this).data('config');
                if (CONFIG[key]) {
                    if ($(this).is('a') && key.includes('EMAIL')) {
                        $(this).attr('href', 'mailto:' + CONFIG[key]);
                    } else if ($(this).is('a') && key.includes('PHONE')) {
                        $(this).attr('href', 'tel:' + CONFIG[key].replace(/\s/g, ''));
                    } else if ($(this).is('a') && (key === 'FACEBOOK' || key === 'TWITTER' || key === 'INSTAGRAM' || key === 'LINKEDIN')) {
                        $(this).attr('href', CONFIG[key]);
                    }
                    $(this).text(CONFIG[key]);
                }
            });
        }
    });

    // Facts counter
    $('[data-toggle="counter-up"]').counterUp({
        delay: 10,
        time: 2000
    });

    // Project carousel
    $(".project-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        loop: true,
        center: true,
        dots: false,
        nav: true,
        navText: [
            '<i class="bi bi-chevron-left"></i>',
            '<i class="bi bi-chevron-right"></i>'
        ],
        responsive: {
            0: { items: 1 },
            576: { items: 2 },
            768: { items: 3 },
            992: { items: 4 },
            1200: { items: 5 }
        }
    });

    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        center: true,
        dots: false,
        loop: true,
        nav: true,
        navText: [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ],
        responsive: {
            0: { items: 1 },
            768: { items: 2 }
        }
    });

    // Web3Forms Logic
    async function submitToWeb3Forms(formData, $form, $btn, originalBtnText) {
        $btn.prop('disabled', true).text('Sending...');
        formData.append("access_key", CONFIG.WEB3FORMS_ACCESS_KEY);

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });
            const data = await response.json();
            if (response.ok) {
                alert("Success! Your message has been sent.");
                $form[0].reset();
            } else {
                alert("Error: " + (data.message || "Failed to send"));
            }
        } catch (error) {
            alert("Connection error. Please try again.");
        } finally {
            $btn.prop('disabled', false).text(originalBtnText);
        }
    }

    $(document).on('submit', '#newsletterForm', function (e) {
        e.preventDefault();
        var email = $('#newsletterEmail').val();
        var formData = new FormData();
        formData.append("email", email);
        formData.append("title", "Newsletter Subscription");
        formData.append("message", "Request for newsletter subscription from: " + email);
        formData.append("time", new Date().toLocaleString());
        submitToWeb3Forms(formData, $(this), $(this).find('button'), 'SignUp');
    });

    $(document).on('submit', '#contactForm', function (e) {
        e.preventDefault();
        var name = $('#name').val().trim();
        var email = $('#email').val().trim();
        var phone = $('#phone').val().trim();
        var subject = $('#subject').val().trim();
        var message = $('#message').val().trim();

        if (name === "" || phone === "" || !/^\d{10}$/.test(phone)) {
            alert("Please provide a valid name and 10-digit phone number.");
            return;
        }

        var formData = new FormData();
        formData.append("name", name);
        formData.append("email", email || "Not Provided");
        formData.append("phone", phone);
        formData.append("title", subject); // Yeh aapke template ke {{title}} mein jayega
        formData.append("message", message);
        formData.append("time", new Date().toLocaleString()); // Yeh {{time}} mein jayega
        formData.append("from_name", "PropertyTrust Search Lead");

        submitToWeb3Forms(formData, $(this), $(this).find('button[type="submit"]'), 'Send Message');
    });

})(jQuery);
