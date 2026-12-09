$(function() {
  let path = new URL(window.location.href).pathname

  let needsOrr = path.includes("/catalog/") && getCookie("orr_rules_of_use") != "y"
  let needsNewsletter = getCookie("newsletter") != "y" && $('#newsletter-modal').length > 0

  function showOrr() {
    $('#rules-modal').modal({keyboard: true});
  }

  if (needsNewsletter) {
    document.cookie = 'newsletter=y;max-age=15770000;path=/'

    if (needsOrr) {
      // Wait until the newsletter modal is fully closed, then show ORR
      $('#newsletter-modal').one('hidden.bs.modal', showOrr);
    }
    $('#newsletter-modal').modal({keyboard: true});
  } else if (needsOrr) {
    showOrr();
  }
});

function getCookie(cname) {
  let name = cname + "=";
  let decodedCookie = decodeURIComponent(document.cookie);
  let ca = decodedCookie.split(';');
  for(let i = 0; i <ca.length; i++) {
    let c = ca[i];
    while (c.charAt(0) == ' ') {
      c = c.substring(1);
    }
    if (c.indexOf(name) == 0) {
      return c.substring(name.length, c.length);
    }
  }
  return "";
}
