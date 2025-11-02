// Task 0: Document Ready
$(function(){
  console.log('jQuery is ready!');

  // Extra btn to re-print ready
  $('#t0-console').on('click', function(){
    console.log('jQuery is still ready!');
  });

  // Task 1
  $('#t1-id').on('click', function() {
    $('#t1-box .t1-text:first').text('Changed via ID selector with .text() (HTML tags escaped).');
  });  

  $('#t1-class').on('click', function(){
    $('.t1-text').html('<strong>Updated</strong> via class selector with .html()');
  });

  $('#t1-tag').on('click', function(){
    $('#t1-box p').each(function(i){
      $(this).text('Tag <p> #' + (i+1) + ' changed by tag selector.');
    });
  });

  $('#t1-css').on('click', function(){
    $('#t1-box').css({
      background:'#fefce8',
      borderColor:'#fde68a',
      color:'#082f49',
      padding:'16px',
      borderWidth:'2px'
    });
  });

  // Task 2: Visibility
  $('#t2-hide').on('click', ()=> $('#t2-p').hide());
  $('#t2-show').on('click', ()=> $('#t2-p').show());
  $('#t2-toggle').on('click', ()=> $('#t2-p').toggle());

  // Task 3: Fade
  $('#t3-in').on('click', ()=> $('#t3-img').fadeIn(300));
  $('#t3-out').on('click', ()=> $('#t3-img').fadeOut(300));
  $('#t3-toggle').on('click', ()=> $('#t3-img').fadeToggle(300));

  // Task 4: Slide
  $('#t4-up').on('click', () => $('#t4-panel').slideUp(200));
  $('#t4-down').on('click', () => $('#t4-panel').slideDown(200));
  $('#t4-toggle').on('click', () => $('#t4-panel').slideToggle(200));

  // Task 5: Add & Remove Elements
  $('#t5-append').on('click', function(){
    $('#t5-list').append('<li>Appended item</li>');
  });
  $('#t5-prepend').on('click', function(){
    $('#t5-list').prepend('<li>Prepended item</li>');
  });
  $('#t5-remove').on('click', function(){
    // remove last <li> if exists
    const $lis = $('#t5-list li');
    if($lis.length){ $lis.last().remove(); }
  });

  // Task 6: Modifying Attributes
  let imgToggle = true;
  $('#t6-change-img').on('click', function(){
    const url = imgToggle ? 'https://static.tildacdn.com/tild3131-6636-4134-b334-313766346662/Frame_49.png' : 'https://static.tildacdn.com/tild3235-3064-4665-a331-383739316363/photo.png';
    $('#t6-img').attr('src', url);
    imgToggle = !imgToggle;
  });

  let linkToggle = true;
  $('#t6-change-link').on('click', function(){
    if(linkToggle){
      $('#t6-link').attr('href','https://www.w3schools.com/jquery/');
      $('#t6-link').text('Open jQuery Tutorial (W3Schools)');
    }else{
      $('#t6-link').attr('href','https://api.jquery.com/');
      $('#t6-link').text('Open jQuery API');
    }
    linkToggle = !linkToggle;
  });

  // Task 7: Form Interaction
  const setLive = () => {
    const name = $('#t7-name').val().trim();
    const email = $('#t7-email').val().trim();
    $('#t7-live-name').text(name || '(empty)');
    $('#t7-live-email').text(email || '(empty)');
  };
  $('#t7-name, #t7-email').on('input', setLive);
  setLive();

  // Task 8: Basic Animation
  const t8orig = { left:0, top:0, width:80, height:80, opacity:1 };
  const applyPos = ($el, pos) => $el.css({ left: pos.left, top: pos.top, width: pos.width, height: pos.height, opacity: pos.opacity });

  applyPos($('#t8-box'), t8orig);

  $('#t8-animate').on('click', function(){
    $('#t8-box').animate({ left: 120, top: 30, width: 140, height: 140 }, 400);
  });
  $('#t8-reset').on('click', function(){ applyPos($('#t8-box'), t8orig); });

  // Task 9: Sequential Animations
  const t9orig = { left:0, top:0, width:80, height:80, opacity:1 };
  applyPos($('#t9-box'), t9orig);

  $('#t9-run').on('click', function(){
    $('#t9-box')
      .animate({ left: 160 }, 300)
      .animate({ top: 120 }, 300)
      .animate({ width: 60, height: 60 }, 300)
      .animate({ left: 0, top: 0, width: 80, height: 80 }, 300);
  });
  $('#t9-reset').on('click', function(){ applyPos($('#t9-box'), t9orig); });

  // Task 10: Combined Animation
  const t10orig = { left:0, top:0, width:80, height:80, opacity:1 };
  applyPos($('#t10-box'), t10orig);

  $('#t10-run').on('click', function(){
    $('#t10-box').animate({ left: 140, top: 40, width: 110, height: 110, opacity: 0.4 }, 450);
  });
  $('#t10-reset').on('click', function(){ applyPos($('#t10-box'), t10orig); });

  // Part 5 — Mini Project: Image Gallery
  $('.g-thumb').on('click', function(){
    const full = $(this).data('full');
    $('.g-thumb').removeClass('active');
    $(this).addClass('active');
    $('#g-main').fadeOut(150, function(){
      $('#g-main').attr('src', full).fadeIn(150);
    });
  });

  $('#g-fade-thumbs').on('click', function(){
    $('.g-thumb').fadeTo(200, 0.25);
  });
  $('#g-show-thumbs').on('click', function(){
    $('.g-thumb').fadeTo(200, 1);
  });
});
