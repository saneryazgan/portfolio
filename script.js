// ---- SAYFA YÜKLENDİĞİNDE ÇALIŞTIR ----
document.addEventListener('DOMContentLoaded', function () {
  temayiBaslat();
  kursoriBaslat();
  daktiloEfektiBaslat();
  navbarKaydirmaBaslat();
  yukariGitDugmesiBaslat();
  projeleriListele();
  sertifikalariListele();
  rozetleriListele();
  yetenekleriListele();
  kategoriFiltresiBaslat();
  scrollAnimasyonuBaslat();
  hamburgerMenusuBaslat();
  parcacikArkaplanBaslat();
  formIslemleri();
});

// ============================================
// 1) TEMA (DARK / LIGHT MODE)
// ============================================
var temaDurumu = 'karanlik';

function temayiBaslat() {
  var kayitliTema = localStorage.getItem('portfolyo-tema') || 'karanlik';
  temaDurumu = kayitliTema;
  document.documentElement.setAttribute('data-tema', temaDurumu);
  temaIkonuGuncelle();

  var temaDugmesi = document.getElementById('temaDugmesi');
  if (temaDugmesi) {
    temaDugmesi.addEventListener('click', temaDegistir);
  }
}

function temaDegistir() {
  temaDurumu = temaDurumu === 'karanlik' ? 'aydinlik' : 'karanlik';
  document.documentElement.setAttribute('data-tema', temaDurumu);
  localStorage.setItem('portfolyo-tema', temaDurumu);
  temaIkonuGuncelle();
}

function temaIkonuGuncelle() {
  var temaIkon = document.getElementById('temaIkon');
  if (temaIkon) {
    temaIkon.textContent = temaDurumu === 'karanlik' ? '☀' : '☾';
  }
}

// ============================================
// 2) CUSTOM CURSOR
// ============================================
function kursoriBaslat() {
  var ozelKursor = document.getElementById('ozelKursor');
  var ozelKursorHalka = document.getElementById('ozelKursorHalka');
  var kursorX = 0, kursorY = 0;
  var halkaX = 0, halkaY = 0;

  document.addEventListener('mousemove', function (e) {
    kursorX = e.clientX;
    kursorY = e.clientY;
    if (ozelKursor) {
      ozelKursor.style.left = kursorX + 'px';
      ozelKursor.style.top = kursorY + 'px';
    }
  });

  function halkaAnimasyonu() {
    halkaX += (kursorX - halkaX) * 0.12;
    halkaY += (kursorY - halkaY) * 0.12;
    if (ozelKursorHalka) {
      ozelKursorHalka.style.left = halkaX + 'px';
      ozelKursorHalka.style.top = halkaY + 'px';
    }
    requestAnimationFrame(halkaAnimasyonu);
  }
  halkaAnimasyonu();

  var tiklananElemanlar = document.querySelectorAll('a, button, .filtre-btn, .proje-kart');
  tiklananElemanlar.forEach(function (eleman) {
    eleman.addEventListener('mouseenter', function () {
      ozelKursor && ozelKursor.classList.add('buyuk');
      ozelKursorHalka && ozelKursorHalka.classList.add('buyuk');
    });
    eleman.addEventListener('mouseleave', function () {
      ozelKursor && ozelKursor.classList.remove('buyuk');
      ozelKursorHalka && ozelKursorHalka.classList.remove('buyuk');
    });
  });
}

// ============================================
// 3) DAKTİLO EFEKTİ (TYPEWRITER)
// ============================================
var daktiloMetinleri = [
  'Web Gelistirici',
  'Frontend Severan',
  'Bilgisayar Programciligi Ogrencisi',
  'JavaScript Meraklisi',
  'Acik Kaynak Destekleyicisi'
];
var mevcutMetinIndex = 0;
var mevcutKarIndex = 0;
var silmeAsamasinda = false;
var daktiloHizi = 90;
var silmeHizi = 45;
var beklemeHizi = 1800;

function daktiloEfektiBaslat() {
  var daktiloAlani = document.getElementById('daktiloMetni');
  if (!daktiloAlani) return;
  daktiloYaz(daktiloAlani);
}

function daktiloYaz(daktiloAlani) {
  var mevcutMetin = daktiloMetinleri[mevcutMetinIndex];

  if (!silmeAsamasinda) {
    if (mevcutKarIndex < mevcutMetin.length) {
      daktiloAlani.textContent += mevcutMetin.charAt(mevcutKarIndex);
      mevcutKarIndex++;
      setTimeout(function () { daktiloYaz(daktiloAlani); }, daktiloHizi);
    } else {
      setTimeout(function () {
        silmeAsamasinda = true;
        daktiloYaz(daktiloAlani);
      }, beklemeHizi);
    }
  } else {
    if (daktiloAlani.textContent.length > 0) {
      daktiloAlani.textContent = daktiloAlani.textContent.slice(0, -1);
      setTimeout(function () { daktiloYaz(daktiloAlani); }, silmeHizi);
    } else {
      silmeAsamasinda = false;
      mevcutKarIndex = 0;
      mevcutMetinIndex = (mevcutMetinIndex + 1) % daktiloMetinleri.length;
      setTimeout(function () { daktiloYaz(daktiloAlani); }, 400);
    }
  }
}

// ============================================
// 4) NAVBAR KAYDIRMA + AKTİF BOLUM
// ============================================
function navbarKaydirmaBaslat() {
  var navbar = document.getElementById('navbar');
  var navBaglantilari = document.querySelectorAll('.nav-baglanti');
  var bolumler = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 60) {
      navbar && navbar.classList.add('kaydiraldi');
    } else {
      navbar && navbar.classList.remove('kaydiraldi');
    }
    aktifBolumBelirle(navBaglantilari, bolumler);
  });
}

function aktifBolumBelirle(navBaglantilari, bolumler) {
  var kaydirmaYeri = window.scrollY + 100;

  bolumler.forEach(function (bolum) {
    var bolumUst = bolum.offsetTop;
    var bolumAlt = bolumUst + bolum.offsetHeight;
    var bolumId = bolum.getAttribute('id');

    if (kaydirmaYeri >= bolumUst && kaydirmaYeri < bolumAlt) {
      navBaglantilari.forEach(function (baglanti) {
        baglanti.classList.remove('aktif');
        if (baglanti.getAttribute('data-bolum') === bolumId) {
          baglanti.classList.add('aktif');
        }
      });
    }
  });
}

// ============================================
// 5) YUKARİ GİT DÜĞMESİ
// ============================================
function yukariGitDugmesiBaslat() {
  var yukariGitDugmesi = document.getElementById('yukariGit');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 400) {
      yukariGitDugmesi && yukariGitDugmesi.classList.add('gorunur');
    } else {
      yukariGitDugmesi && yukariGitDugmesi.classList.remove('gorunur');
    }
  });

  if (yukariGitDugmesi) {
    yukariGitDugmesi.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

// ============================================
// 6) PROJE LİSTESİ (forEach, filter, map)
// ============================================
var projeListesi = [
  {
    id: 1,
    baslik: 'E-Ticaret Platformu',
    aciklama: 'HTML, CSS ve JavaScript ile geliştirilmiş, tam işlevsel bir alışveriş sitesi. Ürün filtreleme, sepet yönetimi ve kullanıcı girişi içerir.',
    kategori: 'web',
    gorsel: 'https://picsum.photos/seed/eticaret/600/350',
    teknolojiler: ['HTML', 'CSS', 'JavaScript', 'LocalStorage']
  },
  {
    id: 2,
    baslik: 'Hava Durumu Uygulaması',
    aciklama: 'OpenWeatherMap API kullanarak gerçek zamanlı hava durumu bilgisi sunan, konum tabanlı dinamik web uygulaması.',
    kategori: 'web',
    gorsel: 'https://picsum.photos/seed/weather/600/350',
    teknolojiler: ['JavaScript', 'REST API', 'CSS Grid', 'Fetch API']
  },
  {
    id: 3,
    baslik: 'Fitness Takip Uygulaması',
    aciklama: 'Günlük egzersiz, kalori ve su tüketimini takip eden, ilerleme grafikleri sunan mobil öncelikli PWA uygulaması.',
    kategori: 'mobil',
    gorsel: 'https://picsum.photos/seed/fitness/600/350',
    teknolojiler: ['PWA', 'JavaScript', 'Chart.js', 'Service Worker']
  },
  {
    id: 4,
    baslik: 'Öğrenci Not Sistemi',
    aciklama: 'MySQL tabanlı, CRUD işlemleri destekleyen öğrenci notlarını ve ders kayıtlarını yöneten tam kapsamlı web uygulaması.',
    kategori: 'veritabani',
    gorsel: 'https://picsum.photos/seed/notlar/600/350',
    teknolojiler: ['PHP', 'MySQL', 'HTML', 'Bootstrap']
  },
  {
    id: 5,
    baslik: 'Veri Analiz Aracı',
    aciklama: 'CSV dosyalarını okuyarak pandas ile analiz eden, matplotlib ile görselleştirme yapan Python tabanlı veri aracı.',
    kategori: 'python',
    gorsel: 'https://picsum.photos/seed/python/600/350',
    teknolojiler: ['Python', 'Pandas', 'Matplotlib', 'NumPy']
  },
  {
    id: 6,
    baslik: 'Sosyal Medya Dashboard',
    aciklama: 'Birden fazla sosyal medya hesabının istatistiklerini birleştiren, analiz ve raporlama sunan modern dashboard uygulaması.',
    kategori: 'web',
    gorsel: 'https://picsum.photos/seed/dashboard/600/350',
    teknolojiler: ['HTML', 'CSS Grid', 'JavaScript', 'D3.js']
  },
  {
    id: 7,
    baslik: 'QR Kod Tarayıcı',
    aciklama: 'Kamera erişimi kullanarak QR kodlarını gerçek zamanlı tarayan, sonuçları kaydeden ve yönlendiren mobil uygulama.',
    kategori: 'mobil',
    gorsel: 'https://picsum.photos/seed/qrcode/600/350',
    teknolojiler: ['JavaScript', 'Camera API', 'ZXing', 'PWA']
  }
];

var seciliKategori = 'hepsi';

function projeleriListele() {
  var projeGrid = document.getElementById('projeGrid');
  if (!projeGrid) return;

  var filtrelenmisprojeler = seciliKategori === 'hepsi'
    ? projeListesi
    : projeListesi.filter(function (proje) { return proje.kategori === seciliKategori; });

  projeGrid.innerHTML = '';

  filtrelenmisprojeler.forEach(function (proje, indeks) {
    var kartHtml = projeKartiOlustur(proje, indeks);
    projeGrid.innerHTML += kartHtml;
  });
}

function projeKartiOlustur(proje, indeks) {
  var teknolojilerHtml = proje.teknolojiler.map(function (tech) {
    return '<span class="tech-etiketi">' + tech + '</span>';
  }).join('');

  return (
    '<div class="proje-kart fade-in" style="animation-delay: ' + (indeks * 0.1) + 's">' +
      '<div class="proje-gorsel">' +
        '<img src="' + proje.gorsel + '" alt="' + proje.baslik + '" loading="lazy" />' +
        '<div class="proje-overlay">' +
          '<span class="proje-etiket">' + proje.kategori.toUpperCase() + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="proje-icerik">' +
        '<h3 class="proje-baslik">' + proje.baslik + '</h3>' +
        '<p class="proje-aciklama">' + proje.aciklama + '</p>' +
        '<div class="proje-teknolojiler">' + teknolojilerHtml + '</div>' +
      '</div>' +
    '</div>'
  );
}

// ============================================
// 7) KATEGORİ FİLTRESİ
// ============================================
function kategoriFiltresiBaslat() {
  var filtreDugmeleri = document.querySelectorAll('.filtre-btn');

  filtreDugmeleri.forEach(function (dugme) {
    dugme.addEventListener('click', function () {
      filtreDugmeleri.forEach(function (d) { d.classList.remove('aktif'); });
      dugme.classList.add('aktif');
      seciliKategori = dugme.getAttribute('data-kategori');
      projeleriListele();
      setTimeout(function () { scrollAnimasyonuBaslat(); }, 100);
    });
  });
}

// ============================================
// 8) YETENEKler / SKILL BARLARI
// ============================================
var yetenekler = [
  { adi: 'HTML', yuzde: 90 },
  { adi: 'CSS', yuzde: 82 },
  { adi: 'JavaScript', yuzde: 75 },
  { adi: 'SQL', yuzde: 65 },
  { adi: 'Git & GitHub', yuzde: 78 },
  { adi: 'Responsive Tasarim', yuzde: 88 }
];

function yetenekleriListele() {
  var yetenekListesi = document.getElementById('yetenekListesi');
  if (!yetenekListesi) return;

  yetenekler.forEach(function (yetenek) {
    var satirHtml =
      '<div class="yetenek-satir">' +
        '<div class="yetenek-ust">' +
          '<span class="yetenek-adi">' + yetenek.adi + '</span>' +
          '<span class="yetenek-yuzde">' + yetenek.yuzde + '%</span>' +
        '</div>' +
        '<div class="bar-arkaplan">' +
          '<div class="bar-dolgu" data-yuzde="' + yetenek.yuzde + '" style="width: 0%"></div>' +
        '</div>' +
      '</div>';
    yetenekListesi.innerHTML += satirHtml;
  });
}

function barlariBaslat() {
  var barDolguları = document.querySelectorAll('.bar-dolgu');
  barDolguları.forEach(function (bar) {
    var hedefYuzde = bar.getAttribute('data-yuzde');
    if (bar.style.width === '0%' || bar.style.width === '') {
      setTimeout(function () {
        bar.style.width = hedefYuzde + '%';
      }, 200);
    }
  });
}

// ============================================
// 9) SERTİFİKALAR
// ============================================
var sertifikaListesi = [
  { icon: '🏆', isim: 'Web Gelistirme Temelleri', kurum: 'Google — 2023', renk: '#4285f4' },
  { icon: '🎓', isim: 'JavaScript Esaslari', kurum: 'freeCodeCamp — 2023', renk: '#0a0a23' },
  { icon: '🔐', isim: 'Siber Guvenlik Giris', kurum: 'Cisco NetAcad — 2024', renk: '#1ba0d7' },
  { icon: '📊', isim: 'Python ile Veri Analizi', kurum: 'Kaggle — 2024', renk: '#20beff' },
  { icon: '🌐', isim: 'Responsive Web Tasarim', kurum: 'freeCodeCamp — 2023', renk: '#0a0a23' }
];

function sertifikalariListele() {
  var sertifikaGrid = document.getElementById('sertifikaGrid');
  if (!sertifikaGrid) return;

  sertifikaListesi.forEach(function (sertifika) {
    var kartHtml =
      '<div class="sertifika-kart">' +
        '<div class="sertifika-rozet">' + sertifika.icon + '</div>' +
        '<div class="sertifika-bilgi">' +
          '<strong>' + sertifika.isim + '</strong>' +
          '<span>' + sertifika.kurum + '</span>' +
        '</div>' +
      '</div>';
    sertifikaGrid.innerHTML += kartHtml;
  });
}

// ============================================
// 10) ROZETLER
// ============================================
var rozetListesi = [
  { ikon: '', etiket: 'Hot Streak — 30 Gun Seri' },
  { ikon: '', etiket: 'GitHub Star Kazanani' },
  { ikon: '', etiket: 'Ilk Deployu Yapti' },
  { ikon: '', etiket: 'Bug Avcisi' },
  { ikon: '', etiket: 'Hackathon Katilimcisi' },
  { ikon: '', etiket: '10+ Kurs Tamamladi' },
  { ikon: '', etiket: 'Acik Kaynak Katkici' },
  { ikon: '', etiket: 'Hedef Odakli Gelistirici' }
];

function rozetleriListele() {
  var rozetGrid = document.getElementById('rozetGrid');
  if (!rozetGrid) return;

  rozetListesi.forEach(function (rozet) {
    var rozetHtml =
      '<div class="rozet-kart">' +
        '<span>' + rozet.ikon + '</span>' +
        '<span>' + rozet.etiket + '</span>' +
      '</div>';
    rozetGrid.innerHTML += rozetHtml;
  });
}

// ============================================
// 11) SCROLL ANIMASYONU (REVEAL)
// ============================================
function scrollAnimasyonuBaslat() {
  var fadeElemanlari = document.querySelectorAll('.fade-in');

  var gozlemci = new IntersectionObserver(function (kayitlar) {
    kayitlar.forEach(function (kayit) {
      if (kayit.isIntersecting) {
        kayit.target.classList.add('gorunur');

        // Skill barlarını aç
        if (kayit.target.classList.contains('yetenek-panel') || kayit.target.closest('.yetenek-panel')) {
          barlariBaslat();
        }
        // Yetenekler bölümüne gelince barları başlat
        var barinIci = kayit.target.querySelector('.bar-dolgu');
        if (barinIci) {
          barlariBaslat();
        }
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  fadeElemanlari.forEach(function (eleman) {
    gozlemci.observe(eleman);
  });
}

// ============================================
// 12) HAMBURGER MENÜ
// ============================================
function hamburgerMenusuBaslat() {
  var hamburger = document.getElementById('hamburger');
  var navListesi = document.getElementById('navListesi');

  if (hamburger && navListesi) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('acik');
      navListesi.classList.toggle('acik');
    });

    var navBaglantilari = navListesi.querySelectorAll('.nav-baglanti');
    navBaglantilari.forEach(function (baglanti) {
      baglanti.addEventListener('click', function () {
        hamburger.classList.remove('acik');
        navListesi.classList.remove('acik');
      });
    });
  }
}

// ============================================
// 13) PARTİKÜL ARKAPLAN CANVAS ANİMASYONU
// ============================================
function parcacikArkaplanBaslat() {
  var canvas = document.getElementById('parcacikCanvas');
  if (!canvas) return;

  var ctx = canvas.getContext('2d');
  var parcaciklar = [];
  var parcacikSayisi = 60;

  function canvasBoyutuAyarla() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  canvasBoyutuAyarla();
  window.addEventListener('resize', canvasBoyutuAyarla);

  function Parcacik() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.boyut = Math.random() * 2.5 + 0.5;
    this.hizX = (Math.random() - 0.5) * 0.4;
    this.hizY = (Math.random() - 0.5) * 0.4;
    this.opaklık = Math.random() * 0.5 + 0.1;
  }

  Parcacik.prototype.guncelle = function () {
    this.x += this.hizX;
    this.y += this.hizY;
    if (this.x < 0 || this.x > canvas.width) this.hizX *= -1;
    if (this.y < 0 || this.y > canvas.height) this.hizY *= -1;
  };

  Parcacik.prototype.ciz = function () {
    var tema = document.documentElement.getAttribute('data-tema');
    var renk = tema === 'aydinlik' ? '0, 153, 133' : '0, 245, 200';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.boyut, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(' + renk + ', ' + this.opaklık + ')';
    ctx.fill();
  };

  for (var i = 0; i < parcacikSayisi; i++) {
    parcaciklar.push(new Parcacik());
  }

  function baglantilarCiz() {
    var tema = document.documentElement.getAttribute('data-tema');
    var renk = tema === 'aydinlik' ? '0, 153, 133' : '0, 245, 200';
    for (var a = 0; a < parcaciklar.length; a++) {
      for (var b = a + 1; b < parcaciklar.length; b++) {
        var mesafe = Math.sqrt(
          Math.pow(parcaciklar[a].x - parcaciklar[b].x, 2) +
          Math.pow(parcaciklar[a].y - parcaciklar[b].y, 2)
        );
        if (mesafe < 120) {
          ctx.beginPath();
          ctx.moveTo(parcaciklar[a].x, parcaciklar[a].y);
          ctx.lineTo(parcaciklar[b].x, parcaciklar[b].y);
          ctx.strokeStyle = 'rgba(' + renk + ', ' + (0.12 * (1 - mesafe / 120)) + ')';
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animasyonCalistir() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    parcaciklar.forEach(function (p) {
      p.guncelle();
      p.ciz();
    });
    baglantilarCiz();
    requestAnimationFrame(animasyonCalistir);
  }

  animasyonCalistir();
}

// ============================================
// 14) FORM İŞLEMLERİ
// ============================================
function formIslemleri() {
  var iletisimForm = document.getElementById('iletisimForm');
  if (!iletisimForm) return;

  iletisimForm.addEventListener('submit', function (olay) {
    olay.preventDefault();

    var formIsim = document.getElementById('formIsim').value;
    var formEposta = document.getElementById('formEposta').value;
    var formMesaj = document.getElementById('formMesaj').value;

    if (!formIsim || !formEposta || !formMesaj) {
      mesajGoster('Lütfen tüm alanları doldurun!', 'hata');
      return;
    }

    var gonderDugmesi = iletisimForm.querySelector('.gonder-btn');
    gonderDugmesi.textContent = 'Gönderiliyor...';
    gonderDugmesi.disabled = true;

    setTimeout(function () {
      mesajGoster('Mesajınız gönderildi! En kısa sürede dönüş yapacağım.', 'basari');
      iletisimForm.reset();
      gonderDugmesi.textContent = 'Mesaj Gönder';
      gonderDugmesi.disabled = false;
    }, 1500);
  });
}

function mesajGoster(metin, tip) {
  var mevcutMesaj = document.querySelector('.bildirim-kutusu');
  if (mevcutMesaj) mevcutMesaj.remove();

  var bildirim = document.createElement('div');
  bildirim.className = 'bildirim-kutusu';
  bildirim.textContent = metin;
  bildirim.style.cssText =
    'position: fixed; bottom: 5rem; left: 50%; transform: translateX(-50%);' +
    'background: ' + (tip === 'basari' ? 'var(--vurgu)' : '#e74c3c') + ';' +
    'color: ' + (tip === 'basari' ? '#000' : '#fff') + ';' +
    'padding: 1rem 2rem; border-radius: 8px; z-index: 9000;' +
    'font-family: "Space Mono", monospace; font-size: 0.8rem;' +
    'box-shadow: 0 8px 30px rgba(0,0,0,0.3);' +
    'animation: bildirim-goster 0.3s ease forwards;';

  document.body.appendChild(bildirim);

  setTimeout(function () {
    bildirim.style.opacity = '0';
    bildirim.style.transition = 'opacity 0.4s ease';
    setTimeout(function () { bildirim.remove(); }, 400);
  }, 3500);
}

// ============================================
// 15) HOVER GLOW EFEKTİ (Proje kartları)
// ============================================
document.addEventListener('mouseover', function (olay) {
  var kart = olay.target.closest('.proje-kart');
  if (kart) {
    kart.style.boxShadow = '0 20px 50px rgba(0, 245, 200, 0.15)';
  }
});

document.addEventListener('mouseout', function (olay) {
  var kart = olay.target.closest('.proje-kart');
  if (kart && !kart.matches(':hover')) {
    kart.style.boxShadow = '';
  }
});