(function ($) {
	"use strict";

  //========== PRELOADER ==========>
	$(window).on('load', function (event) {
		$('.preloader').delay(500).fadeOut(500);
	});
  //========== PRELOADER// ==========>

  //========== STICKY HEADER, BACK TO TOP ==========>	
	const headerArea = document.querySelectorAll('.header-area')
	headerArea.forEach(area => { 
		let height;
		let scrollUp = document.querySelector('.scroll-up')
		window.addEventListener('resize', ()=>{addHeaderHeight()})
		window.addEventListener('load', ()=>{addHeaderHeight()})
		function addHeaderHeight() {
			height = area.clientHeight
			document.documentElement.style.setProperty('--header-h', height + 'px')
		}
		window.addEventListener('scroll', ()=>{
			if (window.scrollY > height) {
					area.classList.add('sticky')
					scrollUp.classList.add('sticky')
			}else{
					area.classList.remove('sticky')
					scrollUp.classList.remove('sticky')
			}
		})
		scrollUp.addEventListener('click', ()=>{        
			document.body.scrollTop = 0;
			document.documentElement.scrollTop = 0;
		})
	});
  //========== STICKY HEADER, BACK TO TOP// ==========>

  //========== MAGNIFIC POPUP ==========>
	$('.video-btn').magnificPopup({
		type: 'iframe'
	});
	$('.pop-img-btn').magnificPopup({
		type: 'image'
	});
	$('.gallery-item a').magnificPopup({
		type: 'image',
		gallery: {
			enabled: true,
		}
	});
  //========== MAGNIFIC POPUP// ==========>
  
  //========== NICE SELECT ==========>
  $('select').niceSelect();
  //========== NICE SELECT// ==========>
  	
  //========== ONE PAGE NAV ==========>
	var top_offset = $('.header-area').height() - 170;
	$('.mainmenu ul, .sidebar ul').onePageNav({
		scrollOffset: top_offset,
	});
  //========== ONE PAGE NAV// ==========>

  //========== SKROLLR JS ==========>	
	var skrollrSetting = {
		forceHeight: false,
		smoothScrollingDuration: 500,
	}
	var s = skrollr.init(skrollrSetting);
	function doubleAction() {
		if (window.matchMedia("(max-width: 991px)").matches) {
		  s.destroy();
		} else {
		  s = skrollr.init(skrollrSetting)
		}
	}
	window.addEventListener('load', () => { doubleAction() })
	window.addEventListener('resize', () => { doubleAction() })
  //========== SKROLLR JS// ==========>

  //========== HERO slider ==========>
	$('.hero-slider').slick({
		slidesToShow: 1,
		slidesToScroll: 1,
		dots: false,
		arrows: false,
		prevArrow: '<button type="button" class="slick-prev"><i class="fal fa-angle-left"></i></button>',
		nextArrow: '<button type="button" class="slick-next"><i class="fal fa-angle-right"></i></button>',

		responsive: [{
				breakpoint: 1200,
				settings: {
					slidesToShow: 1,
				}
			},
			{
				breakpoint: 991,
				settings: {
					slidesToShow: 1,
				}
			},
			{
				breakpoint: 767,
				settings: {
					slidesToShow: 1,
				}
			},
			{
				breakpoint: 480,
				settings: {
					slidesToShow: 1,
				}
			}
		]
	});
  //========== HERO slider// ==========>

  //========== TESTIMONY slider ==========>
	$('.testimony-slider').slick({
		slidesToShow: 1,
		slidesToScroll: 1,
		dots: false,
		arrows: false,
		prevArrow: '<button type="button" class="slick-prev"><i class="fal fa-angle-left"></i></button>',
		nextArrow: '<button type="button" class="slick-next"><i class="fal fa-angle-right"></i></button>',
		infinite: false,

		responsive: [{
				breakpoint: 1200,
				settings: {
					slidesToShow: 1,
				}
			},
			{
				breakpoint: 991,
				settings: {
					slidesToShow: 1,
				}
			},
			{
				breakpoint: 767,
				settings: {
					slidesToShow: 1,
				}
			},
			{
				breakpoint: 480,
				settings: {
					slidesToShow: 1,
				}
			}
		]
	});
  //========== TESTIMONY slider// ==========>

  
	// clone menu to sidebar
	const mainmenu = document.querySelectorAll('.mainmenu')
	mainmenu.forEach(wrap => {
		let linkUl = wrap.querySelector('ul')
		let sidebarMenu = document.querySelector('.sidebar-menu')
		sidebarMenu.appendChild(linkUl.cloneNode(true))
	});

	// sidebar menu clicking event
	const resBar = document.querySelectorAll(
		".humberger-bar, .sidebar-slide-overlay"
	);
	resBar.forEach((btn) => {
		btn.addEventListener("click", () => {
			sidebarMenuAction();
		});
	});
	function sidebarMenuAction() {
		for (let i = 0; i < resBar.length; i++) {
			resBar[i].classList.toggle("active");
		}
		document.querySelector(".sidebar-slide").classList.toggle("active");
	}

})(jQuery);