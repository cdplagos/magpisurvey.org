jQuery(function($){
	
	if(cur_page_data.pageid == 1){
		$('.header').css('width','90%');	
	}
	
	var $window = $(window),
	$body = $('body');
		
	$(document).ready(function() {
		
		if(cur_page_data.pageid == 1 || cur_page_data.pagename == "home"){
			
		}
		else{
			$('.header_mid_row,.header_lower_row').css('display','none');
			$('.header_img').css('padding-bottom','0');	
			$('.header').css('background','#101010');
			$('.site-content').css('padding-top','69px');
		}
		
	}); 
 
	// SCROLLTO THE TOP
	// Show or hide the sticky footer button
	$window.scroll(function() {
		if ($(this).scrollTop() > 200) {
			$('.to_top').fadeIn(200);
		}else{
			$('.to_top').fadeOut(200);
			}
	});		
		
	// Animate the scroll to top
	$('.to_top').click(function(event) {
		event.preventDefault();
	
		$('html, body').animate({scrollTop: 0}, 300);
	});
	/////////////
	
	$(window).scroll(function() {
	    
	   if (($(".header").offset().top > 50) && (cur_page_data.pageid == 1 || cur_page_data.pagename == "home")) {
			$('.header').css('background','#101010'); 
		} 
		else if (($(".header").offset().top > 0)&& (cur_page_data.pageid == 1 || cur_page_data.pagename == "home")) {
			$('.header').css('background','none'); 
		} 
	
	});
		
});
