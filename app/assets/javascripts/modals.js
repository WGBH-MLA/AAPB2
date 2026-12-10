$(function() {
  const path = window.location.pathname
  const needsOrr = path.includes("/catalog/") && getCookie("orr_rules_of_use") != "y"
  const needsNewsletter = getCookie("newsletter") != "y" && $('#newsletter-modal').length > 0

  const $newsletter = $('#newsletter-modal')
  const $rules = $('#rules-modal')
  let newsletterOpen = false

  if (needsNewsletter) {
    newsletterOpen = true
    document.cookie = 'newsletter=y;max-age=15770000;path=/'

    // Block anything else from opening the rules modal while the newsletter is up
    $rules.on('show.bs.modal', function (e) {
      if (newsletterOpen) e.preventDefault()
    })

    // When the newsletter finishes closing, release the block and show ORR if needed
    $newsletter.one('hidden.bs.modal', function () {
      newsletterOpen = false
      if (needsOrr) $rules.modal('show')
    })

    $newsletter.modal({ keyboard: true })
  } else if (needsOrr) {
    $rules.modal({ keyboard: true })
  }
})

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
