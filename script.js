/* 한국미용예술진흥협회 — interactions */
(function () {
  'use strict';

  var header = document.getElementById('siteHeader');
  var menuToggle = document.getElementById('menuToggle');
  var nav = document.getElementById('primaryNav');
  var navLinks = nav ? Array.prototype.slice.call(nav.querySelectorAll('a')) : [];

  /* Header state on scroll */
  var onScroll = function () {
    if (window.scrollY > 12) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Mobile menu */
  var closeMenu = function () {
    nav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', '메뉴 열기');
    document.body.style.overflow = '';
  };

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuToggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
      document.body.style.overflow = open ? 'hidden' : '';
    });

    /* 메뉴에서 섹션으로 이동 — 드로어를 닫은 뒤 직접 스크롤한다.
       body { overflow: hidden } 상태에서 해시 기본 동작은 모바일 브라우저가
       무시하므로, 닫기를 먼저 끝내고 좌표로 옮긴 뒤 주소만 갱신한다. */
    navLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        var href = link.getAttribute('href') || '';

        if (href.charAt(0) !== '#') {
          closeMenu();
          return;
        }

        var target = href.length > 1 ? document.getElementById(href.slice(1)) : null;
        if (!target) {
          closeMenu();
          return;
        }

        e.preventDefault();
        closeMenu();

        var headerOffset = header ? header.getBoundingClientRect().height : 0;
        var top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset - 8;
        if (top < 0) top = 0;

        var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        window.requestAnimationFrame(function () {
          window.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
          if (window.history && window.history.replaceState) {
            window.history.replaceState(null, '', href);
          } else {
            window.location.hash = href;
          }
        });
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        closeMenu();
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 940 && nav.classList.contains('is-open')) closeMenu();
    });
  }

  /* Reveal on scroll */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { revealObserver.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* Scroll spy for navigation */
  var sections = ['about', 'business', 'credential', 'certifications', 'news', 'activities', 'resources', 'organization', 'membership', 'faq', 'inquiry', 'join', 'visit']
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  var setActive = function (id) {
    var alias = { credential: 'certifications' };
    var target = alias[id] || id;
    navLinks.forEach(function (link) {
      var href = link.getAttribute('href') || '';
      link.classList.toggle('is-active', href === '#' + target);
    });
  };

  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    sections.forEach(function (s) { spy.observe(s); });
  }
})();

/* 한국미용예술진흥협회 — 홈페이지 회원가입 신청 폼 (Web3Forms) */
(function () {
  'use strict';

  var form = document.getElementById('joinForm');
  if (!form) return;

  var ENDPOINT = 'https://api.web3forms.com/submit';
  var KST = 'Asia/Seoul';

  var el = function (id) { return document.getElementById(id); };

  var nameInput = el('applicantName');
  var birthInput = el('birth');
  var phoneInput = el('phone');
  var postcodeInput = el('postcode');
  var roadInput = el('roadAddress');
  var detailInput = el('detailAddress');
  var manualInput = el('manualAddress');
  var orgSelect = el('orgType');
  var consentInput = el('consent');
  var addressField = el('addressField');
  var interestField = el('interestField');
  var dateField = el('applyDate');
  var subjectField = el('applySubject');
  var honeypot = form.querySelector('input[name="botcheck"]');
  var submitBtn = el('joinSubmit');
  var submitLabel = submitBtn ? submitBtn.innerHTML : '';
  var alertBox = el('joinAlert');
  var successBox = el('joinSuccess');
  var successName = el('joinSuccessName');
  var successTime = el('joinSuccessTime');
  var againBtn = el('joinAgain');
  var postcodeLayer = el('postcodeLayer');
  var postcodeEmbed = el('postcodeEmbed');
  var postcodeBtn = el('addrSearch');
  var postcodeClose = el('postcodeClose');
  var manualBtn = el('addrManual');
  var postcodeReady = false;

  form.noValidate = true;

  /* ---------- 날짜 ---------- */
  var todayISO = function () {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: KST, year: 'numeric', month: '2-digit', day: '2-digit'
    }).format(new Date());
  };

  var kstStamp = function () {
    var d = new Intl.DateTimeFormat('sv-SE', {
      timeZone: KST, year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
    }).format(new Date());
    return d + ' (KST)';
  };

  if (birthInput) {
    birthInput.max = todayISO();
    birthInput.min = '1900-01-01';
  }

  /* ---------- 휴대폰 자동 하이픈 ---------- */
  if (phoneInput) {
    phoneInput.addEventListener('input', function () {
      var d = phoneInput.value.replace(/[^0-9]/g, '').slice(0, 11);
      var out = d;
      if (d.length > 7) {
        if (d.length === 10) {
          out = d.slice(0, 3) + '-' + d.slice(3, 6) + '-' + d.slice(6);
        } else {
          out = d.slice(0, 3) + '-' + d.slice(3, 7) + '-' + d.slice(7);
        }
      } else if (d.length > 3) {
        out = d.slice(0, 3) + '-' + d.slice(3);
      }
      phoneInput.value = out;
    });
  }

  /* ---------- 주소 검색 (다음 우편번호) ---------- */
  var closePostcode = function () {
    if (!postcodeLayer) return;
    postcodeLayer.classList.remove('is-open');
    if (postcodeBtn) postcodeBtn.setAttribute('aria-expanded', 'false');
  };

  var openPostcode = function () {
    if (!postcodeLayer) return;
    var daum = window.daum;
    if (!daum || !daum.Postcode) {
      manualInput.hidden = false;
      if (manualBtn) {
        manualBtn.setAttribute('aria-expanded', 'true');
        manualBtn.textContent = '직접 입력 닫기';
      }
      manualInput.focus();
      setError('address', '주소 검색을 불러오지 못했습니다. 주소를 직접 입력해 주세요.');
      return;
    }
    postcodeLayer.classList.add('is-open');
    if (postcodeBtn) postcodeBtn.setAttribute('aria-expanded', 'true');
    if (!postcodeReady) {
      new daum.Postcode({
        oncomplete: function (data) {
          postcodeInput.value = data.zonecode || '';
          roadInput.value = data.roadAddress || data.jibunAddress || data.address || '';
          manualInput.value = '';
          manualInput.hidden = true;
          if (manualBtn) {
            manualBtn.setAttribute('aria-expanded', 'false');
            manualBtn.textContent = '주소 검색이 안 되나요? 직접 입력';
          }
          closePostcode();
          setError('address', '');
          detailInput.focus();
        },
        width: '100%',
        height: '100%'
      }).embed(postcodeEmbed);
      postcodeReady = true;
    }
    postcodeLayer.scrollIntoView({ block: 'nearest' });
  };

  if (postcodeBtn) postcodeBtn.addEventListener('click', openPostcode);
  if (postcodeClose) postcodeClose.addEventListener('click', closePostcode);

  if (manualBtn) {
    manualBtn.addEventListener('click', function () {
      var open = manualInput.hidden;
      manualInput.hidden = !open;
      manualBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      manualBtn.textContent = open ? '직접 입력 닫기' : '주소 검색이 안 되나요? 직접 입력';
      if (open) {
        closePostcode();
        manualInput.focus();
      }
    });
  }

  var addressValue = function () {
    var manual = manualInput ? manualInput.value.trim() : '';
    if (manual) return manual;
    var road = roadInput ? roadInput.value.trim() : '';
    if (!road) return '';
    var detail = detailInput ? detailInput.value.trim() : '';
    var zone = postcodeInput ? postcodeInput.value.trim() : '';
    return (zone ? '(' + zone + ') ' : '') + road + (detail ? ', ' + detail : '');
  };

  /* ---------- 오류 표시 ---------- */
  var errorTargets = {
    name: nameInput,
    birth: birthInput,
    phone: phoneInput,
    address: roadInput,
    org: orgSelect,
    consent: consentInput
  };

  function setError(key, message) {
    var box = el('err-' + key);
    if (box) box.textContent = message || '';
    var target = errorTargets[key];
    if (target) {
      if (message) {
        target.setAttribute('aria-invalid', 'true');
        target.classList.add('is-invalid');
      } else {
        target.removeAttribute('aria-invalid');
        target.classList.remove('is-invalid');
      }
    }
    var consent = el('consent');
    if (key === 'consent' && consent) {
      var wrap = consent.closest('.apply-consent');
      if (wrap) wrap.classList.toggle('is-invalid', !!message);
    }
  }

  function clearErrors() {
    ['name', 'birth', 'phone', 'address', 'org', 'consent'].forEach(function (k) {
      setError(k, '');
    });
  }

  var invalid = [];

  function fail(key, message, input) {
    setError(key, message);
    if (input) invalid.push(input);
  }

  function validate() {
    clearErrors();
    invalid = [];

    var name = nameInput.value.trim();
    if (!name) {
      fail('name', '성명을 입력해 주세요.', nameInput);
    } else if (name.length > 40) {
      fail('name', '성명은 40자 이내로 입력해 주세요.', nameInput);
    }

    var bv = birthInput.value;
    if (!bv) {
      fail('birth', '생년월일을 입력해 주세요.', birthInput);
    } else {
      var bd = new Date(bv + 'T00:00:00');
      var now = new Date();
      if (isNaN(bd.getTime()) || bd > now || bd.getFullYear() < 1900) {
        fail('birth', '생년월일을 정확히 입력해 주세요.', birthInput);
      }
    }

    var digits = phoneInput.value.replace(/[^0-9]/g, '');
    if (!digits) {
      fail('phone', '휴대폰 번호를 입력해 주세요.', phoneInput);
    } else if (!/^(01[016789])\d{7,8}$/.test(digits)) {
      fail('phone', '휴대폰 번호를 정확히 입력해 주세요. (예: 010-1234-5678)', phoneInput);
    }

    var manual = manualInput ? manualInput.value.trim() : '';
    var road = roadInput ? roadInput.value.trim() : '';
    var detail = detailInput ? detailInput.value.trim() : '';
    if (manual) {
      if (manual.replace(/\s/g, '').length < 8) {
        fail('address', '주소를 조금 더 자세히 입력해 주세요. (시/군/구, 도로명, 상세주소)', manualInput);
      }
    } else if (!road) {
      fail('address', '주소 검색으로 도로명 주소를 선택하거나, 직접 입력으로 주소를 적어 주세요.', postcodeBtn);
    } else if (!detail) {
      fail('address', '상세주소(동·호수)를 입력해 주세요. 건물 전체를 쓰는 주소라면 ‘건물 전체’라고 적어 주세요.', detailInput);
    }

    if (!orgSelect.value) {
      fail('org', '소속 / 직종을 선택해 주세요.', orgSelect);
    }

    if (!consentInput.checked) {
      fail('consent', '개인정보 수집·이용 및 정관 목적에 동의해 주세요.', consentInput);
    }

    if (invalid.length) {
      var first = invalid[0];
      if (first.focus) first.focus({ preventScroll: true });
      if (first.scrollIntoView) first.scrollIntoView({ block: 'center' });
      return false;
    }
    return true;
  }

  /* ---------- 전송 ---------- */
  function showAlert(html) {
    if (!alertBox) return;
    alertBox.innerHTML = html;
    alertBox.classList.add('is-shown');
  }

  function hideAlert() {
    if (!alertBox) return;
    alertBox.classList.remove('is-shown');
    alertBox.textContent = '';
  }

  function setBusy(busy) {
    if (!submitBtn) return;
    submitBtn.disabled = !!busy;
    submitBtn.innerHTML = busy ? '접수 중…' : submitLabel;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    hideAlert();
    if (!validate()) return;

    var name = nameInput.value.trim();
    var interests = Array.prototype.slice
      .call(form.querySelectorAll('.apply-checks input[type="checkbox"]'))
      .filter(function (c) { return c.checked; })
      .map(function (c) { return c.value; });

    addressField.value = addressValue();
    interestField.value = interests.join(', ');
    dateField.value = kstStamp();
    subjectField.value = '[한국미용예술진흥협회] 홈페이지 회원가입 신청 – ' + name;

    var payload = new FormData(form);
    if (honeypot && honeypot.checked) payload.set('botcheck', 'true');

    setBusy(true);

    fetch(ENDPOINT, {
      method: 'POST',
      body: payload,
      headers: { Accept: 'application/json' }
    })
      .then(function (res) {
        return res.json().catch(function () {
          return { success: false, message: '서버 응답을 확인하지 못했습니다.' };
        });
      })
      .then(function (data) {
        if (data && (data.success === true || data.success === 'true')) {
          if (successName) successName.textContent = name;
          if (successTime) successTime.textContent = dateField.value;
          form.classList.add('is-hidden');
          if (successBox) {
            successBox.hidden = false;
            successBox.scrollIntoView({ block: 'center' });
          }
          form.reset();
          postcodeInput.value = '';
          roadInput.value = '';
          detailInput.value = '';
          manualInput.value = '';
          manualInput.hidden = true;
          if (manualBtn) {
            manualBtn.setAttribute('aria-expanded', 'false');
            manualBtn.textContent = '주소 검색이 안 되나요? 직접 입력';
          }
          closePostcode();
        } else {
          var reason = data && data.message ? ' (' + data.message + ')' : '';
          showAlert('가입 신청을 접수하지 못했습니다' + reason + '. 잠시 후 다시 시도해 주시거나 <a href="mailto:myljb@naver.com">myljb@naver.com</a>으로 신청 내용을 보내 주세요. 입력하신 내용은 그대로 남아 있습니다.');
        }
      })
      .catch(function () {
        showAlert('네트워크 연결 때문에 가입 신청을 접수하지 못했습니다. 잠시 후 다시 시도해 주시거나 <a href="mailto:myljb@naver.com">myljb@naver.com</a>으로 신청 내용을 보내 주세요. 입력하신 내용은 그대로 남아 있습니다.');
      })
      .then(function () {
        setBusy(false);
      });
  });

  if (againBtn) {
    againBtn.addEventListener('click', function () {
      if (successBox) successBox.hidden = true;
      form.classList.remove('is-hidden');
      hideAlert();
      clearErrors();
      nameInput.focus();
    });
  }
})();

/* 한국미용예술진흥협회 — 학교·기관 특강 · MOU 문의 폼 (Web3Forms) */
(function () {
  'use strict';

  var form = document.getElementById('inquiryForm');
  if (!form) return;

  var ENDPOINT = 'https://api.web3forms.com/submit';
  var KST = 'Asia/Seoul';

  var el = function (id) { return document.getElementById(id); };

  var orgInput = el('orgName');
  var personInput = el('contactPerson');
  var contactInput = el('contact');
  var typeSelect = el('inquiryType');
  var scheduleInput = el('inquirySchedule');
  var messageInput = el('inquiryMessage');
  var consentInput = el('inquiryConsent');
  var dateField = el('inquiryDate');
  var honeypot = form.querySelector('input[name="botcheck"]');
  var submitBtn = el('inquirySubmit');
  var submitLabel = submitBtn ? submitBtn.innerHTML : '';
  var alertBox = el('inquiryAlert');
  var successBox = el('inquirySuccess');
  var successOrg = el('inquirySuccessOrg');
  var successTime = el('inquirySuccessTime');
  var againBtn = el('inquiryAgain');

  form.noValidate = true;

  /* ---------- 접수 시각 (KST) ---------- */
  var kstStamp = function () {
    var d = new Intl.DateTimeFormat('sv-SE', {
      timeZone: KST, year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
    }).format(new Date());
    return d + ' (KST)';
  };

  /* ---------- 오류 표시 ---------- */
  var targets = {
    orgName: orgInput,
    contactPerson: personInput,
    contact: contactInput,
    inquiryType: typeSelect,
    inquirySchedule: scheduleInput,
    inquiryMessage: messageInput,
    inquiryConsent: consentInput
  };
  var keys = ['orgName', 'contactPerson', 'contact', 'inquiryType', 'inquirySchedule', 'inquiryMessage', 'inquiryConsent'];

  function setError(key, message) {
    var box = el('err-' + key);
    if (box) box.textContent = message || '';
    var target = targets[key];
    if (target) {
      if (message) {
        target.setAttribute('aria-invalid', 'true');
        target.classList.add('is-invalid');
      } else {
        target.removeAttribute('aria-invalid');
        target.classList.remove('is-invalid');
      }
    }
    if (key === 'inquiryConsent' && consentInput) {
      var wrap = consentInput.closest('.apply-consent');
      if (wrap) wrap.classList.toggle('is-invalid', !!message);
    }
  }

  function clearErrors() {
    keys.forEach(function (k) { setError(k, ''); });
  }

  var invalid = [];

  function fail(key, message, input) {
    setError(key, message);
    if (input) invalid.push(input);
  }

  function validate() {
    clearErrors();
    invalid = [];

    var org = orgInput.value.trim();
    if (!org) {
      fail('orgName', '기관 또는 학교명을 입력해 주세요.', orgInput);
    } else if (org.length < 2) {
      fail('orgName', '기관·학교명을 2자 이상 입력해 주세요.', orgInput);
    }

    var person = personInput.value.trim();
    if (!person) {
      fail('contactPerson', '담당자명과 직위를 입력해 주세요.', personInput);
    } else if (person.length < 2) {
      fail('contactPerson', '담당자명을 2자 이상 입력해 주세요.', personInput);
    }

    var contact = contactInput.value.trim();
    if (!contact) {
      fail('contact', '연락처 또는 이메일을 입력해 주세요.', contactInput);
    } else {
      var compact = contact.replace(/\s/g, '');
      var digits = compact.replace(/[^0-9]/g, '');
      var isEmail = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(compact);
      var isPhone = /^[0-9+()\-.]+$/.test(compact) && digits.length >= 9 && digits.length <= 12;
      if (!isEmail && !isPhone) {
        fail('contact', '연락처(전화번호)나 이메일 주소 형식을 확인해 주세요. (예: 010-1234-5678, school@example.com)', contactInput);
      }
    }

    if (!typeSelect.value) {
      fail('inquiryType', '문의 유형을 선택해 주세요.', typeSelect);
    }

    var schedule = scheduleInput.value.trim();
    if (schedule.length > 100) {
      fail('inquirySchedule', '희망 일정·대상은 100자 이내로 적어 주세요.', scheduleInput);
    }

    var message = messageInput.value.trim();
    if (!message) {
      fail('inquiryMessage', '문의 내용을 입력해 주세요.', messageInput);
    } else if (message.length < 5) {
      fail('inquiryMessage', '문의 내용을 5자 이상 적어 주세요.', messageInput);
    }

    if (!consentInput.checked) {
      fail('inquiryConsent', '개인정보 수집·이용에 동의해 주세요.', consentInput);
    }

    if (invalid.length) {
      var first = invalid[0];
      if (first.focus) first.focus({ preventScroll: true });
      if (first.scrollIntoView) first.scrollIntoView({ block: 'center' });
      return false;
    }
    return true;
  }

  /* ---------- 전송 ---------- */
  function showAlert(html) {
    if (!alertBox) return;
    alertBox.innerHTML = html;
    alertBox.classList.add('is-shown');
  }

  function hideAlert() {
    if (!alertBox) return;
    alertBox.classList.remove('is-shown');
    alertBox.textContent = '';
  }

  function setBusy(busy) {
    if (!submitBtn) return;
    submitBtn.disabled = !!busy;
    submitBtn.innerHTML = busy ? '보내는 중…' : submitLabel;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    hideAlert();
    if (!validate()) return;

    var org = orgInput.value.trim();

    dateField.value = kstStamp();

    var payload = new FormData(form);
    if (honeypot && honeypot.checked) payload.set('botcheck', 'true');

    setBusy(true);

    fetch(ENDPOINT, {
      method: 'POST',
      body: payload,
      headers: { Accept: 'application/json' }
    })
      .then(function (res) {
        return res.json().catch(function () {
          return { success: false, message: '서버 응답을 확인하지 못했습니다.' };
        });
      })
      .then(function (data) {
        if (data && (data.success === true || data.success === 'true')) {
          if (successOrg) successOrg.textContent = org;
          if (successTime) successTime.textContent = dateField.value;
          form.classList.add('is-hidden');
          if (successBox) {
            successBox.hidden = false;
            successBox.scrollIntoView({ block: 'center' });
          }
          form.reset();
          clearErrors();
        } else {
          var reason = data && data.message ? ' (' + data.message + ')' : '';
          showAlert('문의를 접수하지 못했습니다' + reason + '. 잠시 후 다시 시도해 주시거나 <a href="mailto:myljb@naver.com">myljb@naver.com</a>으로 문의 내용을 보내 주세요. 입력하신 내용은 그대로 남아 있습니다.');
        }
      })
      .catch(function () {
        showAlert('네트워크 연결 때문에 문의를 접수하지 못했습니다. 잠시 후 다시 시도해 주시거나 <a href="mailto:myljb@naver.com">myljb@naver.com</a>으로 문의 내용을 보내 주세요. 입력하신 내용은 그대로 남아 있습니다.');
      })
      .then(function () {
        setBusy(false);
      });
  });

  if (againBtn) {
    againBtn.addEventListener('click', function () {
      if (successBox) successBox.hidden = true;
      form.classList.remove('is-hidden');
      hideAlert();
      clearErrors();
      orgInput.focus();
    });
  }
})();
