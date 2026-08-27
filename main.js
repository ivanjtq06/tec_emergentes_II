// ============================================
// JHONAVI GYM · JAVASCRIPT PRINCIPAL
// ============================================

document.addEventListener('DOMContentLoaded', function() {

    // ---- CONTADOR DE SOCIOS (solo en index) ----
    var counterDisplay = document.getElementById('counterDisplay');
    var incrementBtn = document.getElementById('incrementBtn');
    var decrementBtn = document.getElementById('decrementBtn');
    var resetBtn = document.getElementById('resetBtn');
  
    if (counterDisplay) {
      var count = parseInt(counterDisplay.textContent) || 256;
  
      function updateDisplay() {
        counterDisplay.textContent = count;
        counterDisplay.style.transform = 'scale(1.1)';
        setTimeout(function() {
          counterDisplay.style.transform = 'scale(1)';
        }, 120);
      }
  
      if (incrementBtn) {
        incrementBtn.addEventListener('click', function() {
          count += 1;
          updateDisplay();
          console.log('[JHONAVI] Socios incrementados a ' + count);
        });
      }
  
      if (decrementBtn) {
        decrementBtn.addEventListener('click', function() {
          if (count > 0) {
            count -= 1;
            updateDisplay();
            console.log('[JHONAVI] Socios decrementados a ' + count);
          } else {
            alert('¡Los socios no pueden ser negativos! 💪');
          }
        });
      }
  
      if (resetBtn) {
        resetBtn.addEventListener('click', function() {
          count = 256;
          updateDisplay();
          console.log('[JHONAVI] Contador reiniciado a ' + count);
        });
      }
    }
  
    // ---- BOTÓN CTA ----
    var ctaButton = document.getElementById('ctaButton');
    if (ctaButton) {
      ctaButton.addEventListener('click', function() {
        alert('¡Bienvenido a JHONAVI GYM! 💪\nComienza tu transformación hoy.');
        var originalText = ctaButton.innerHTML;
        ctaButton.innerHTML = '<i class="fas fa-check"></i> ¡Listo!';
        setTimeout(function() {
          ctaButton.innerHTML = originalText;
        }, 1800);
      });
    }
  
    // ---- FORMULARIO DE CONTACTO ----
    var contactForm = document.getElementById('contactForm');
    if (contactForm) {
      contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        var nombre = document.getElementById('nombre')?.value || '';
        var email = document.getElementById('email')?.value || '';
        var mensaje = document.getElementById('mensaje')?.value || '';
  
        if (nombre && email && mensaje) {
          alert('✅ Mensaje enviado, ' + nombre + '.\nTe contactaremos pronto a ' + email + '.');
          contactForm.reset();
        } else {
          alert('⚠️ Por favor, completa todos los campos.');
        }
      });
    }
  
    // ---- BOTONES DE PLANES ----
    var planBtns = document.querySelectorAll('.btn-plan');
    planBtns.forEach(function(btn) {
      btn.addEventListener('click', function() {
        var plan = this.getAttribute('data-plan') || 'plan';
        alert('🎯 Has seleccionado el plan "' + plan + '".\nPronto recibirás más información.');
      });
    });
  
    // ---- NAVEGACIÓN ACTIVA ----
    var currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('nav a').forEach(function(link) {
      var href = link.getAttribute('href');
      if (href === currentPage) {
        link.classList.add('active');
      }
    });
  
    console.log('🏋️ JHONAVI GYM · Web cargada correctamente');
    console.log('📌 Proyecto con 10+ commits simulados');
  });