var x = Math.max(0, Math.min(100, Math.ceil(Math.random() * 70)));
var y = Math.max(0, Math.min(100, Math.ceil(Math.random() * 60)));
var deg = Math.max(-20, Math.min(100, Math.ceil(Math.random() * 90)));

$(".home").css({
  top: y + '%',
  left: x + '%',
  transform: 'rotate(' + deg + 'deg)'
});


$(document).on("scroll", function(){
  $(".home").addClass("pos")
});


$(".home").on("click", function(){
  $(".home").addClass("pos")
});
