document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. SHRINKING NAVIGATION HEADER
  // ==========================================
  const headerWrapper = document.getElementById('headerWrapper');
  const scrollDistance = 50;

  const handleHeaderScroll = () => {
    if (!headerWrapper) return;
    if (window.scrollY > scrollDistance) {
      headerWrapper.classList.add('shrinked');
    } else {
      headerWrapper.classList.remove('shrinked');
    }
  };

  // Run on load and on scroll
  handleHeaderScroll();
  window.addEventListener('scroll', handleHeaderScroll, { passive: true });


  // ==========================================
  // 1B. MOBILE HAMBURGER MENU TOGGLE
  // ==========================================
  const hamburgerMenu = document.getElementById('hamburgerMenu');
  const navLinks = document.querySelector('.nav-links');

  if (hamburgerMenu && navLinks) {
    hamburgerMenu.addEventListener('click', () => {
      hamburgerMenu.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Close mobile nav when clicking any link inside
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburgerMenu.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }


  // ==========================================
  // 2. INTERACTIVE AGENCY VS DIY COMPARISON
  // ==========================================
  const toggleDiy = document.getElementById('toggleDiy');
  const toggleAgency = document.getElementById('toggleAgency');
  const diyPanel = document.getElementById('diyPanel');
  const agencyPanel = document.getElementById('agencyPanel');

  const showDiy = () => {
    if (toggleDiy) toggleDiy.classList.add('active');
    if (toggleAgency) toggleAgency.classList.remove('active');
    
    // Highlight DIY Panel, dim agency
    if (diyPanel) {
      diyPanel.style.border = '2px solid var(--green)';
      diyPanel.style.boxShadow = 'var(--shadow-lg)';
      diyPanel.style.opacity = '1';
      diyPanel.style.transform = 'scale(1.01)';
    }
    
    if (agencyPanel) {
      agencyPanel.style.border = '1px solid var(--line)';
      agencyPanel.style.boxShadow = 'none';
      agencyPanel.style.opacity = '0.7';
      agencyPanel.style.transform = 'scale(0.99)';
    }
  };

  const showAgency = () => {
    if (toggleAgency) toggleAgency.classList.add('active');
    if (toggleDiy) toggleDiy.classList.remove('active');
    
    // Highlight Agency Panel, dim DIY
    if (agencyPanel) {
      agencyPanel.style.border = '2px solid var(--ink)';
      agencyPanel.style.boxShadow = 'var(--shadow-lg)';
      agencyPanel.style.opacity = '1';
      agencyPanel.style.transform = 'scale(1.01)';
    }
    
    if (diyPanel) {
      diyPanel.style.border = '1px solid var(--line)';
      diyPanel.style.boxShadow = 'none';
      diyPanel.style.opacity = '0.7';
      diyPanel.style.transform = 'scale(0.99)';
    }
  };

  // Add click listeners
  if (toggleDiy && toggleAgency) {
    toggleDiy.addEventListener('click', showDiy);
    toggleAgency.addEventListener('click', showAgency);
    
    // Initial active state visual reinforcement
    showDiy();
  }


  // ==========================================
  // 3. ACCESSIBLE FAQ ACCORDIONS (SMOOTH HEIGHT)
  // ==========================================
  const faqTriggers = document.querySelectorAll('.faq-trigger');

  faqTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      const panel = trigger.nextElementSibling;

      // Close all other FAQs first
      faqTriggers.forEach(otherTrigger => {
        if (otherTrigger !== trigger) {
          otherTrigger.setAttribute('aria-expanded', 'false');
          otherTrigger.classList.remove('active');
          if (otherTrigger.nextElementSibling) {
            otherTrigger.nextElementSibling.style.maxHeight = '0px';
          }
        }
      });

      // Toggle current FAQ
      if (isExpanded) {
        trigger.setAttribute('aria-expanded', 'false');
        trigger.classList.remove('active');
        panel.style.maxHeight = '0px';
      } else {
        trigger.setAttribute('aria-expanded', 'true');
        trigger.classList.add('active');
        // Smoothly animate height using scrollHeight
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });


  // ==========================================
  // 4. SCROLL ENTRY REVEALS (INTERSECTIONOBSERVER)
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          // Once animated, no need to track again
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback: immediately show elements if IntersectionObserver is unsupported
    revealElements.forEach(el => el.classList.add('revealed'));
  }


  // ==========================================
  // 5. INTERACTIVE BETA APPLICATION MODAL
  // ==========================================
  const modalOverlay = document.getElementById('modalOverlay');
  const openCtaButtons = document.querySelectorAll('.btn-cta-open');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalCancelBtn = document.getElementById('modalCancelBtn');
  const betaForm = document.getElementById('betaForm');
  
  const modalFormBody = document.getElementById('modalFormBody');
  const modalFormFooter = document.getElementById('modalFormFooter');
  const successPanel = document.getElementById('successPanel');
  
  const successName = document.getElementById('successName');
  const successEmail = document.getElementById('successEmail');
  const successCloseBtn = document.getElementById('successCloseBtn');

  // Open Modal
  const openModal = () => {
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Lock background scroll
  };

  // Close Modal
  const closeModal = () => {
    if (modalOverlay) modalOverlay.classList.remove('active');
    document.body.style.overflow = ''; // Unlock scroll
    
    // Smooth reset success view back to form after animation finishes
    setTimeout(() => {
      resetModalState();
    }, 300);
  };

  const resetModalState = () => {
    if (successPanel) successPanel.style.display = 'none';
    if (modalFormBody) modalFormBody.style.display = 'block';
    if (modalFormFooter) modalFormFooter.style.display = 'flex';
    if (betaForm) betaForm.reset();
  };

  // Bind Open Buttons
  openCtaButtons.forEach(btn => btn.addEventListener('click', openModal));

  // Bind Close Buttons
  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalCancelBtn) modalCancelBtn.addEventListener('click', closeModal);
  if (successCloseBtn) successCloseBtn.addEventListener('click', closeModal);

  // Close on outside card click
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        closeModal();
      }
    });
  }

  // Handle Form Submission
  if (betaForm) {
    betaForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Retrieve form details
      const nameInput = document.getElementById('applicantName');
      const emailInput = document.getElementById('applicantEmail');

      const name = nameInput ? nameInput.value.trim() : 'Spieler';
      const email = emailInput ? emailInput.value.trim() : 'deine E-Mail';

      // Interpolate successful message values
      if (successName) successName.textContent = name;
      if (successEmail) successEmail.textContent = email;

      // Transition views
      modalFormBody.style.display = 'none';
      modalFormFooter.style.display = 'none';
      successPanel.style.display = 'flex';
      
      console.log('Beta Application Submitted:', {
        name,
        email,
        age: document.getElementById('applicantAge')?.value,
        position: document.getElementById('applicantPosition')?.value,
        club: document.getElementById('applicantClub')?.value,
        video: document.getElementById('applicantVideo')?.value,
        motivation: document.getElementById('applicantMotivation')?.value
      });
    });
  }

  // ==========================================
  // 6. INTERACTIVE BUDGET CALCULATOR ENGINE
  // ==========================================
  const costInput = document.getElementById('total-cost');
  
  if (costInput) {
    // Select remaining elements safely
    const athleticInput = document.getElementById('athletic-scholarship');
    const athleticTypeSelect = document.getElementById('athletic-type');
    const athleticSymbol = document.getElementById('athletic-symbol');
    const academicInput = document.getElementById('academic-scholarship');
    const otherInput = document.getElementById('other-aid');
    const budgetInput = document.getElementById('family-budget');
    
    const athleticNote = document.getElementById('athletic-converted-note');
    const outOfPocketEl = document.getElementById('out-of-pocket');
    const total4YearsEl = document.getElementById('total-4-years');
    const statusBadgeEl = document.getElementById('status-badge');
    const adviceBoxEl = document.getElementById('advice-box');
    const adviceTitleEl = document.getElementById('advice-title');
    const adviceTextEl = document.getElementById('advice-text');

    const barAthletic = document.getElementById('bar-athletic');
    const barAcademic = document.getElementById('bar-academic');
    const barOther = document.getElementById('bar-other');
    const barEigenanteil = document.getElementById('bar-eigenanteil');

    const legendAthleticVal = document.getElementById('legend-athletic-val');
    const legendAthleticPct = document.getElementById('legend-athletic-pct');
    const legendAcademicVal = document.getElementById('legend-academic-val');
    const legendAcademicPct = document.getElementById('legend-academic-pct');
    const legendOtherVal = document.getElementById('legend-other-val');
    const legendOtherPct = document.getElementById('legend-other-pct');
    const legendEigenanteilVal = document.getElementById('legend-eigenanteil-val');
    const legendEigenanteilPct = document.getElementById('legend-eigenanteil-pct');

    const comparisonFill = document.getElementById('comparison-fill');
    const comparisonEigenanteilVal = document.getElementById('comparison-eigenanteil-val');
    const comparisonBudgetVal = document.getElementById('comparison-budget-val');

    let lastAthleticType = 'usd';

    const formatCurrency = (value) => {
      return new Intl.NumberFormat('de-DE', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0
      }).format(value);
    };

    const updateAthleticInputLayout = () => {
      if (!athleticInput || !athleticSymbol || !athleticTypeSelect) return;
      if (athleticTypeSelect.value === 'percent') {
        athleticSymbol.textContent = '%';
        athleticSymbol.style.left = 'auto';
        athleticSymbol.style.right = '16px';
        athleticInput.style.paddingLeft = '16px';
        athleticInput.style.paddingRight = '36px';
      } else {
        athleticSymbol.textContent = '$';
        athleticSymbol.style.left = '16px';
        athleticSymbol.style.right = 'auto';
        athleticInput.style.paddingLeft = '36px';
        athleticInput.style.paddingRight = '16px';
      }
    };

    const updateCharts = (cost, athletic, academic, other, eigenanteil, budget) => {
      if (cost <= 0) {
        if (barAthletic) barAthletic.style.width = '0%';
        if (barAcademic) barAcademic.style.width = '0%';
        if (barOther) barOther.style.width = '0%';
        if (barEigenanteil) barEigenanteil.style.width = '0%';
        
        if (legendAthleticVal) legendAthleticVal.textContent = '$0';
        if (legendAthleticPct) legendAthleticPct.textContent = '0%';
        if (legendAcademicVal) legendAcademicVal.textContent = '$0';
        if (legendAcademicPct) legendAcademicPct.textContent = '0%';
        if (legendOtherVal) legendOtherVal.textContent = '$0';
        if (legendOtherPct) legendOtherPct.textContent = '0%';
        if (legendEigenanteilVal) legendEigenanteilVal.textContent = '$0';
        if (legendEigenanteilPct) legendEigenanteilPct.textContent = '0%';
        
        if (comparisonFill) comparisonFill.style.width = '0%';
        if (comparisonEigenanteilVal) comparisonEigenanteilVal.textContent = '$0';
        if (comparisonBudgetVal) comparisonBudgetVal.textContent = '$0';
        return;
      }

      const athleticPct = (athletic / cost) * 100;
      const academicPct = (academic / cost) * 100;
      const otherPct = (other / cost) * 100;
      const eigenanteilPct = (eigenanteil / cost) * 100;

      if (barAthletic) barAthletic.style.width = `${athleticPct}%`;
      if (barAcademic) barAcademic.style.width = `${academicPct}%`;
      if (barOther) barOther.style.width = `${otherPct}%`;
      if (barEigenanteil) barEigenanteil.style.width = `${eigenanteilPct}%`;

      const checkTextOverlap = (element, percentage, shortLabel) => {
        if (!element) return;
        if (percentage < 9) {
          element.textContent = '';
        } else {
          element.textContent = shortLabel;
        }
      };

      checkTextOverlap(barAthletic, athleticPct, 'Sport');
      checkTextOverlap(barAcademic, academicPct, 'Akad.');
      checkTextOverlap(barOther, otherPct, 'Sonst.');
      checkTextOverlap(barEigenanteil, eigenanteilPct, 'Eigen.');

      if (legendAthleticVal) legendAthleticVal.textContent = formatCurrency(athletic);
      if (legendAthleticPct) legendAthleticPct.textContent = `${Math.round(athleticPct)}%`;
      if (legendAcademicVal) legendAcademicVal.textContent = formatCurrency(academic);
      if (legendAcademicPct) legendAcademicPct.textContent = `${Math.round(academicPct)}%`;
      if (legendOtherVal) legendOtherVal.textContent = formatCurrency(other);
      if (legendOtherPct) legendOtherPct.textContent = `${Math.round(otherPct)}%`;
      if (legendEigenanteilVal) legendEigenanteilVal.textContent = formatCurrency(eigenanteil);
      if (legendEigenanteilPct) legendEigenanteilPct.textContent = `${Math.round(eigenanteilPct)}%`;

      let stateColor = '#C79D3E'; // Gold fallback
      if (eigenanteil > budget) {
        if (eigenanteil <= budget * 1.15) {
          stateColor = '#f9a825'; // yellow fallback
        } else {
          stateColor = '#d32f2f'; // red fallback
        }
      }
      
      if (barEigenanteil) barEigenanteil.style.backgroundColor = stateColor;
      const eigenDots = document.querySelectorAll('.eigenanteil-dot');
      eigenDots.forEach(dot => {
        dot.style.backgroundColor = stateColor;
      });

      let fillPct = 0;
      if (budget > 0) {
        fillPct = (eigenanteil / budget) * 80;
      } else if (eigenanteil > 0) {
        fillPct = 100;
      }

      const clampedFillPct = Math.min(Math.max(fillPct, 0), 100);
      if (comparisonFill) {
        comparisonFill.style.width = `${clampedFillPct}%`;
        comparisonFill.style.backgroundColor = stateColor;
      }

      if (comparisonEigenanteilVal) comparisonEigenanteilVal.textContent = formatCurrency(eigenanteil);
      if (comparisonBudgetVal) comparisonBudgetVal.textContent = formatCurrency(budget);
    };

    const calculate = () => {
      const cost = parseFloat(costInput.value) || 0;
      const academic = parseFloat(academicInput.value) || 0;
      const other = parseFloat(otherInput.value) || 0;
      const budget = parseFloat(budgetInput.value) || 0;
      
      let athleticInputVal = parseFloat(athleticInput.value) || 0;
      let athleticUSD = 0;
      let athleticPercent = 0;

      if (athleticTypeSelect && athleticTypeSelect.value === 'percent') {
        athleticPercent = Math.min(Math.max(athleticInputVal, 0), 100);
        athleticUSD = (athleticPercent / 100) * cost;
        if (athleticNote) athleticNote.innerHTML = `Entspricht <strong>${formatCurrency(athleticUSD)}</strong> pro Jahr`;
      } else {
        athleticUSD = Math.max(athleticInputVal, 0);
        athleticPercent = cost > 0 ? Math.round((athleticUSD / cost) * 100) : 0;
        if (athleticNote) athleticNote.innerHTML = `Entspricht <strong>${athleticPercent}%</strong> der Gesamtkosten`;
      }

      const totalAid = athleticUSD + academic + other;
      const rawOutOfPocket = cost - totalAid;
      const outOfPocket = Math.max(rawOutOfPocket, 0);
      const total4Years = outOfPocket * 4;

      let status = 'GREEN';
      let statusText = 'Im Budget';
      let statusClass = 'status-green-glow';

      if (outOfPocket > budget) {
        if (outOfPocket <= budget * 1.15) {
          status = 'YELLOW';
          statusText = 'Nahe am Budget';
          statusClass = 'status-yellow';
        } else {
          status = 'RED';
          statusText = 'Über Budget';
          statusClass = 'status-red';
        }
      }

      if (rawOutOfPocket <= 0 && cost > 0) {
        status = 'FULL_RIDE';
        statusText = 'Vollstipendium!';
        statusClass = 'status-green-glow';
      }

      if (outOfPocketEl) outOfPocketEl.textContent = formatCurrency(outOfPocket);
      if (total4YearsEl) total4YearsEl.textContent = formatCurrency(total4Years);
      if (statusBadgeEl) {
        statusBadgeEl.textContent = statusText;
        statusBadgeEl.className = `status-badge ${statusClass}`;
      }

      let adviceTitle = '';
      let adviceText = '';

      if (status === 'FULL_RIDE') {
        adviceTitle = 'Wahnsinn! Ein Full-Ride!';
        adviceText = `Dein berechneter Eigenanteil ist <strong>$0</strong>. Das bedeutet, deine Stipendien decken die kompletten Kosten der Uni (oder übertreffen sie sogar!). Das ist der absolute Traum jedes College-Spielers. Mach dich an die Arbeit: Optimiere deine Bewerbung und dein Highlight-Video, um Coaches davon zu überzeugen, dass du dieses Stipendium wert bist. <strong>Bet on yourself!</strong>`;
      } else if (status === 'GREEN') {
        adviceTitle = 'Finanziell voll im grünen Bereich!';
        adviceText = `Super Neuigkeiten für dich und deine Familie! Der jährliche Eigenanteil von <strong>${formatCurrency(outOfPocket)}</strong> liegt voll im Rahmen deines maximalen Budgets von <strong>${formatCurrency(budget)}</strong>. Diese Uni ist finanziell absolut realistisch für euch. Konzentriere dich jetzt darauf, dein sportliches und akademisches Profil weiter zu schärfen und proaktiv mit den Coaches in Kontakt zu treten, um dieses Wunschangebot zu sichern!`;
      } else if (status === 'YELLOW') {
        adviceTitle = 'Kappe in Reichweite – Dranbleiben!';
        adviceText = `Dein Eigenanteil liegt mit <strong>${formatCurrency(outOfPocket)}</strong> leicht über eurem geplanten Budget von <strong>${formatCurrency(budget)}</strong>. Das ist eine absolut realistische Lücke (unter 15%)! Im US-College-System kannst du diese Differenz oft durch Verhandlungen mit dem Coach, zusätzliche akademische Teilstipendien, sonstige Zuschüsse oder einen On-Campus-Nebenjob (bis zu 20 Std./Woche erlaubt) schließen. Sei proaktiv, präsentiere dich professionell und versuche, dein Sportstipendium durch Leistung zu maximieren!`;
      } else {
        adviceTitle = 'Achtung: Budgetgrenze überschritten';
        adviceText = `Der berechnete Eigenanteil von <strong>${formatCurrency(outOfPocket)}</strong> überschreitet euer geplantes Budget von <strong>${formatCurrency(budget)}</strong> um mehr als 15%. Das ist kein Grund, den Kopf in den Sand zu stecken, aber es fordert strategisches Handeln: <br><br>
        1) Suche gezielt nach Universitäten mit niedrigeren Grundkosten (z.B. in anderen Divisionen oder Regionen). <br>
        2) Verbessere deinen Notendurchschnitt (GPA) und deine Testergebnisse, um höhere akademische Stipendien freizuschalten. <br>
        3) Starte ein noch intensiveres Outreach-Programm an Coaches, um ein höheres Sportstipendium herauszuholen. <br><br>
        Nimm dein Schicksal selbst in die Hand – <strong>Bet on yourself!</strong>`;
      }

      if (adviceTitleEl) adviceTitleEl.textContent = adviceTitle;
      if (adviceTextEl) adviceTextEl.innerHTML = adviceText;

      updateCharts(cost, athleticUSD, academic, other, outOfPocket, budget);
    };

    if (athleticTypeSelect) {
      athleticTypeSelect.addEventListener('change', () => {
        const cost = parseFloat(costInput.value) || 0;
        let value = parseFloat(athleticInput.value) || 0;

        if (athleticTypeSelect.value === 'percent' && lastAthleticType === 'usd') {
          if (cost > 0) {
            value = Math.round((value / cost) * 100);
          } else {
            value = 0;
          }
          if (athleticInput) athleticInput.value = Math.min(Math.max(value, 0), 100);
          lastAthleticType = 'percent';
        } else if (athleticTypeSelect.value === 'usd' && lastAthleticType === 'percent') {
          value = Math.round((value / 100) * cost);
          if (athleticInput) athleticInput.value = Math.max(value, 0);
          lastAthleticType = 'usd';
        }

        updateAthleticInputLayout();
        calculate();
      });
    }

    const liveInputs = [costInput, athleticInput, academicInput, otherInput, budgetInput];
    liveInputs.forEach(input => {
      if (!input) return;
      input.addEventListener('input', () => {
        if (parseFloat(input.value) < 0) {
          input.value = 0;
        }
        
        if (input === athleticInput && athleticTypeSelect && athleticTypeSelect.value === 'percent') {
          if (parseFloat(input.value) > 100) {
            input.value = 100;
          }
        }
        
        calculate();
      });
    });

    updateAthleticInputLayout();
    calculate();
  }

  // ==========================================
  // 5. INTERACTIVE RECRUITING CHANCE CALCULATOR
  // ==========================================
  const btnCalculateChance = document.getElementById('btnCalculateChance');
  const calcLeague = document.getElementById('calcLeague');
  const calcGrades = document.getElementById('calcGrades');
  const calcPlaceholder = document.getElementById('calcPlaceholder');
  const calcActiveResults = document.getElementById('calcActiveResults');
  
  const calcGpaVal = document.getElementById('calcGpaVal');
  const calcDivisionsVal = document.getElementById('calcDivisionsVal');
  const calcChancesVal = document.getElementById('calcChancesVal');
  const calcBudgetVal = document.getElementById('calcBudgetVal');

  if (btnCalculateChance) {
    btnCalculateChance.addEventListener('click', () => {
      if (!calcLeague || !calcGrades || !calcPlaceholder || !calcActiveResults) return;
      const league = calcLeague.value;
      const grades = calcGrades.value;

      // GPA calculation
      let gpa = "3.0";
      let gpaText = "Gut";
      if (grades === 'excellent') {
        gpa = "3.7 - 4.0";
        gpaText = "Hervorragend";
      } else if (grades === 'good') {
        gpa = "3.2 - 3.6";
        gpaText = "Sehr gut";
      } else if (grades === 'average') {
        gpa = "2.5 - 3.1";
        gpaText = "Befriedigend";
      } else {
        gpa = "1.8 - 2.4";
        gpaText = "Kritisch (Nachprüfung nötig)";
      }

      // Divisions & Chance determination
      let divisions = "";
      let chances = "";
      let budget = "";

      if (league === 'bundesliga') {
        divisions = "NCAA D1, NCAA D2, NAIA";
        if (grades === 'excellent' || grades === 'good') {
          chances = "Sehr hoch (Vollstipendium oder hohes Stacking möglich)";
          budget = "$0 - $5.000 / Jahr";
        } else {
          chances = "Hoch (Sportstipendium hoch, akademisches Stacking limitiert)";
          budget = "$5.000 - $10.000 / Jahr";
        }
      } else if (league === 'oberliga') {
        divisions = "NCAA D2, NAIA, NJCAA (JUCO) DI";
        if (grades === 'excellent') {
          chances = "Hoch (Optimales Stacking aus Sport + akademischer Merit Aid)";
          budget = "$4.000 - $8.000 / Jahr";
        } else if (grades === 'good') {
          chances = "Hoch (Gutes sportliches Teilstipendium + akademisches Stacking)";
          budget = "$6.000 - $12.000 / Jahr";
        } else {
          chances = "Mittel (Hauptfokus auf sportliches Teilstipendium)";
          budget = "$10.000 - $15.000 / Jahr";
        }
      } else if (league === 'landesliga') {
        divisions = "NCAA D2 (mitte/unten), NAIA, NJCAA DI/DII";
        if (grades === 'excellent') {
          chances = "Hoch (Starkes akademisches Stacking gleicht sportliches Niveau aus)";
          budget = "$6.000 - $10.000 / Jahr";
        } else if (grades === 'good') {
          chances = "Mittel (Teilstipendien möglich, Fleiß beim Outreach nötig)";
          budget = "$9.000 - $14.000 / Jahr";
        } else {
          chances = "Moderat (Vor allem NJCAA/JUCO als exzellentes Sprungbrett)";
          budget = "$12.000 - $18.000 / Jahr";
        }
      } else {
        // bezirksliga/kreisliga
        divisions = "NJCAA (JUCO) DII, NCAA D3 (nur akademisch), NAIA (unten)";
        if (grades === 'excellent') {
          chances = "Mittel (Hervorragende akademische Hilfen in NCAA D3 / NAIA)";
          budget = "$8.000 - $13.000 / Jahr";
        } else if (grades === 'good') {
          chances = "Moderat (Guter JUCO-Weg zur sportlichen & schulischen Weiterentwicklung)";
          budget = "$11.000 - $16.000 / Jahr";
        } else {
          chances = "Kritisch (JUCO-Weg empfohlen; intensiver DIY-Outreach zwingend)";
          budget = "$14.000 - $20.000+ / Jahr";
        }
      }

      // Display results
      calcPlaceholder.style.display = 'none';
      calcActiveResults.style.display = 'block';

      if (calcGpaVal) calcGpaVal.innerText = `${gpa} (${gpaText})`;
      if (calcDivisionsVal) calcDivisionsVal.innerText = divisions;
      if (calcChancesVal) calcChancesVal.innerText = chances;
      if (calcBudgetVal) calcBudgetVal.innerText = budget;
    });
  }

  // ==========================================
  // 6. INTERACTIVE 5-PHASE RECRUITING PIPELINE
  // ==========================================
  const phaseTabBtns = document.querySelectorAll('.phase-tab-btn');
  const phaseCanvas = document.getElementById('phaseCanvas');

  const phasesData = {
    "1": {
      icon: "📚",
      duration: "Wochen 1–4",
      title: "Phase 1: Das Fundament (Foundation)",
      desc: "Erstelle deine ehrliche sportliche und akademische Selbsteinschätzung. Berechne deinen vorläufigen Notendurchschnitt (GPA), richte eine professionelle E-Mail-Adresse ein und erstelle eine Liste von 30 realistischen Target-Schulen.",
      tasks: [
        "Akademische Zeugnisse (ab Klasse 9) digitalisieren und übersetzen",
        "NCAA/NAIA Eligibility Center Anforderungen detailliert prüfen",
        "Liste von mindestens 30 geeigneten Target-Schulen aufbauen",
        "Vorläufigen US-GPA mit dem Notenrechner ermitteln"
      ],
      docs: "Abiturzeugnisse / Halbjahresinformationen, Notenschlüssel der Schule"
    },
    "2": {
      icon: "🎬",
      duration: "Wochen 5–8",
      title: "Phase 2: Das Highlight-Video (Highlight Video)",
      desc: "Dein Video ist dein wichtigstes Aushängeschild. US-Coaches verbringen meist weniger als 60 Sekunden mit der ersten Sichtung. Optimiere den Einstieg, füge Spotlight-Grafiken hinzu und präsentiere deine stärksten Szenen direkt.",
      tasks: [
        "Spielszenen-Rohmaterial (Spiele der letzten 12 Monate) sammeln",
        "Intro-Folie mit Name, Position, Jahrgang und E-Mail erstellen",
        "Video auf 2 bis maximal 5 Minuten kürzen",
        "Visuelle Marker (Pfeile oder Kreise) in jeder Szene einfügen",
        "Video auf YouTube (nicht gelistet) oder Vimeo hochladen"
      ],
      docs: "Spiele-Rohmaterial, Grafik-Tools, Video-Schnitt-Leitfaden"
    },
    "3": {
      icon: "✉️",
      duration: "Wochen 9–14",
      title: "Phase 3: Der Outreach & Follow-up (Outreach)",
      desc: "Jetzt gehst du in die Offensive. Kontaktiere Trainer systematisch über personalisierte E-Mails und Instagram DMs. Dein Notion-Tracker hilft dir dabei, den Überblick über Fristen und offene Antworten zu behalten.",
      tasks: [
        "Notion Coach-Tracker einrichten und befüllen",
        "Englisches Anschreiben individuell personalisieren (keine Massenmails!)",
        "Erste Welle von 40 E-Mails absenden (idealerweise US-Vormittag)",
        "Social Media Erstkontakte (X/Twitter & Instagram) aufbauen",
        "Nach 7-10 Tagen höflich und diszipliniert per E-Mail nachfassen"
      ],
      docs: "Notion Coach-Tracker Link, E-Mail-Outreach Vorlagen"
    },
    "4": {
      icon: "💬",
      duration: "Wochen 15–20",
      title: "Phase 4: Gespräche & Angebote (Offers)",
      desc: "Sobald ein Trainer Interesse signalisiert, geht es in die direkten Verhandlungen. Führe professionelle Zoom-Gespräche, berechne das Budget genau und entscheide dich für das beste Gesamtpaket aus Sport und Studium.",
      tasks: [
        "Fragenkatalog für Coach-Zoom-Gespräche vorbereiten",
        "Simulationsgespräch (z.B. mit unserem Guide oder Community) führen",
        "Finanzierungspläne (Out-of-pocket Costs) mit dem Rechner aufstellen",
        "Sportliche Angebote und Stacking (Akademisch + Athletisch) vergleichen",
        "Offizielle Zusage (Verbal Commitment) an den Wunsch-Coach geben"
      ],
      docs: "Budget-Rechner Excel/Web, Zoom Vorbereitungsskript"
    },
    "5": {
      icon: "🛡️",
      duration: "Wochen 21–28",
      title: "Phase 5: Zusage, Zulassung & Visum (Departure)",
      desc: "Der sportliche Teil ist geschafft. Nun folgt die bürokratische Phase: die Universitätszulassung (Admission), die Registrierung bei den Eligibility Centers, das I-20 Formular und die Visa-Beantragung bei der Botschaft.",
      tasks: [
        "National Letter of Intent (NLI) final unterschreiben",
        "Universitäts-Bewerbung (Admission) offiziell abschließen",
        "I-20 Formular anfordern und SEVIS I-901 Gebühr entrichten",
        "DS-160 Visumsantrag ausfüllen und Botschaftstermin buchen",
        "Internationale US-Krankenversicherung abschließen und Flug buchen"
      ],
      docs: "NLI-Vertrag, I-20 Dokument, Reisepass, Botschafts-Zulassungsbrief"
    }
  };

  const renderPhase = (phaseId) => {
    const data = phasesData[phaseId];
    if (!data || !phaseCanvas) return;

    // Fade out
    phaseCanvas.style.opacity = '0';
    phaseCanvas.style.transform = 'translateY(10px)';

    setTimeout(() => {
      let tasksHtml = '';
      data.tasks.forEach((task, index) => {
        tasksHtml += `
          <label class="task-checkbox-label" style="display: flex; align-items: flex-start; gap: 10px; margin-bottom: 12px; font-size: 14px; color: var(--ink); cursor: pointer;">
            <input type="checkbox" style="margin-top: 3px; cursor: pointer; accent-color: var(--green);" />
            <span>${task}</span>
          </label>
        `;
      });

      phaseCanvas.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: start; gap: 20px; flex-wrap: wrap; margin-bottom: 24px;">
          <div>
            <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 8px;">
              <span style="font-size: 32px;">${data.icon}</span>
              <h3 style="font-size: 22px; margin: 0; color: var(--ink);">${data.title}</h3>
            </div>
            <p style="font-size: 14px; color: var(--muted); line-height: 1.6; max-width: 680px; margin: 0;">${data.desc}</p>
          </div>
          <div style="background-color: var(--green-soft); color: var(--green); padding: 8px 16px; border-radius: var(--radius-sm); font-size: 13px; font-weight: 700;">
            ${data.duration}
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 32px; align-items: start; margin-top: 20px;">
          <div>
            <h4 style="font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px; color: var(--muted); margin-bottom: 16px;">Deine Aufgaben (Interaktiv abhaken):</h4>
            <div class="phase-tasks-checkboxes" style="display: flex; flex-direction: column;">
              ${tasksHtml}
            </div>
          </div>
          <div style="background-color: rgba(255, 255, 255, 0.4); border: 1px solid var(--line); border-radius: var(--radius-md); padding: 20px;">
            <h4 style="font-size: 13px; text-transform: uppercase; color: var(--ink); margin-top: 0; margin-bottom: 12px; display: flex; align-items: center; gap: 6px;">
              📂 Erforderliche Dokumente:
            </h4>
            <p style="font-size: 13px; color: var(--muted); line-height: 1.5; margin: 0;">
              ${data.docs}
            </p>
          </div>
        </div>
      `;

      // Fade in
      phaseCanvas.style.opacity = '1';
      phaseCanvas.style.transform = 'translateY(0)';
    }, 200);
  };

  const phaseRangeInput = document.getElementById('phaseRangeInput');
  const phaseSliderProgress = document.getElementById('phaseSliderProgress');
  const phaseNodes = document.querySelectorAll('.phase-node');

  const updateSliderState = (phaseNum) => {
    if (!phaseSliderProgress) return;

    // 1. Update range input value
    if (phaseRangeInput) {
      phaseRangeInput.value = phaseNum;
    }

    // 2. Update progress bar width (percentage from 0% to 100% for min=1 to max=5)
    const percentage = (phaseNum - 1) * 25;
    phaseSliderProgress.style.width = `${percentage}%`;

    // 3. Update nodes styling
    phaseNodes.forEach(node => {
      const nodeVal = parseInt(node.getAttribute('data-node'), 10);
      if (nodeVal < phaseNum) {
        // Completed
        node.style.background = 'var(--green)';
        node.style.border = '3px solid var(--green)';
        node.style.color = 'var(--surface)';
        node.style.transform = 'scale(1.0)';
      } else if (nodeVal === phaseNum) {
        // Active
        node.style.background = 'var(--surface)';
        node.style.border = '3px solid var(--green)';
        node.style.color = 'var(--green)';
        node.style.transform = 'scale(1.15)';
        node.style.boxShadow = '0 4px 12px rgba(11,18,32,0.10), 0 0 0 6px rgba(199,157,62,0.0)';
      } else {
        // Future
        node.style.background = 'var(--surface)';
        node.style.border = '3px solid var(--line-strong)';
        node.style.color = 'var(--muted)';
        node.style.transform = 'scale(1.0)';
      }
    });

    // 4. Update the active tab button style
    if (phaseTabBtns.length > 0) {
      phaseTabBtns.forEach(btn => {
        const tabVal = btn.getAttribute('data-phase');
        if (tabVal === String(phaseNum)) {
          btn.classList.add('active');
          btn.style.color = 'var(--green)';
          btn.style.borderBottom = '3px solid var(--green)';
          btn.style.fontWeight = '700';
        } else {
          btn.classList.remove('active');
          btn.style.color = 'var(--muted)';
          btn.style.borderBottom = 'none';
          btn.style.fontWeight = '600';
        }
      });
    }
  };

  if (phaseTabBtns.length > 0 && phaseCanvas) {
    phaseTabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const phaseId = parseInt(btn.getAttribute('data-phase'), 10);
        updateSliderState(phaseId);
        renderPhase(String(phaseId));
      });
    });

    if (phaseRangeInput) {
      phaseRangeInput.addEventListener('input', (e) => {
        const phaseVal = parseInt(e.target.value, 10);
        updateSliderState(phaseVal);
        renderPhase(String(phaseVal));
      });
    }

    // Render first phase initially
    updateSliderState(1);
    renderPhase("1");
  }

  // ==========================================
  // HIGHLIGHT VIDEO OPTIMIZER
  // ==========================================
  const videoCheckInputs = document.querySelectorAll('.video-check-input');
  const videoScoreCircle = document.getElementById('videoScoreCircle');
  const videoScorePercent = document.getElementById('videoScorePercent');
  const videoScoreBadge = document.getElementById('videoScoreBadge');
  const videoScoreFeedback = document.getElementById('videoScoreFeedback');
  const videoScoreTips = document.getElementById('videoScoreTips');

  // Tip mappings for unchecked boxes
  const tipMappings = {
    'platziere-highlights': 'Platziere deine absolut besten Szenen (z.B. Tore, wichtige Paraden, Duelle) zwingend in den ersten 30 Sekunden. US-Trainer brechen das Sichten extrem schnell ab, wenn der Anfang langweilig ist.',
    'visualisierung': 'Nutze ein auffälliges visuelles Signal (z.B. einen farbigen Kreis oder Pfeil) ca. 1-2 Sekunden vor jeder deiner Aktionen. Ohne diese Hilfe verliert der Trainer dich in der Masse.',
    'kein-intro': 'Halte dein Intro extrem kompakt (Name, Position, Abschlussjahr - max. 3-5 Sek.). Vermeide aufwendige Intrografiken mit unnötiger Gaming-Musik.',
    'bildqualitaet': 'Nimm deine Szenen in mindestens 720p auf. Bei pixeligem Videomaterial bricht der Trainer sofort ab, da er deine Athletik und Bewegungen nicht präzise beurteilen kann.',
    'perspektive': 'Achte auf eine erhöhte Kameraposition (z.B. Tribüne). Bodennahe Aufnahmen verzerren Abstände und Laufwege komplett und wirken unprofessionell.',
    'videolaenge': 'Kürze dein Video auf 3-5 Minuten. Kein Trainer schaut sich ein 10-minütiges Video an. Konzentriere dich auf die absolute Qualität deiner Aktionen.',
    'keine-drills': 'Fokus auf 11-gegen-11 Spielszenen im Wettkampf. Reine Hütchen-Trainingsvideos haben im US-Recruiting fast keinen sportlichen Aussagewert.',
    'positionsfokus': 'Zeige nur Aktionen, die deine Hauptposition definieren. Als Innenverteidiger will der Trainer keine Freistöße sehen, sondern Tacklings, Spielaufbau und Luftduelle.',
    'taktik-gesamt': 'Zeige dein Verhalten bei Ballverlust und dein defensives Stellungsspiel. Trainer schätzen Spieler mit hohem taktischen Verständnis extrem.',
    'sound-musik': 'Unterlege dein Video mit dezenter Instrumentalsoundtracks oder schalte den Ton ganz stumm. Laute, übersteuerte EDM-Musik wirkt sofort unprofessionell.'
  };

  function updateVideoOptimizer() {
    if (!videoScoreCircle || videoCheckInputs.length === 0) return;

    const total = videoCheckInputs.length;
    let checkedCount = 0;
    const uncheckedTips = [];

    videoCheckInputs.forEach(input => {
      if (input.checked) {
        checkedCount++;
      } else {
        const tipId = input.getAttribute('data-tip');
        if (tipMappings[tipId]) {
          uncheckedTips.push(tipMappings[tipId]);
        }
      }
    });

    const percent = Math.round((checkedCount / total) * 100);
    
    // Update SVG Circle stroke-dashoffset
    // r=55 -> Circumference = 2 * Math.PI * 55 = 345.575
    const circumference = 345.575;
    const offset = circumference - (percent / 100) * circumference;
    if (videoScoreCircle) videoScoreCircle.style.strokeDashoffset = offset;

    // Update Percentage Text
    if (videoScorePercent) videoScorePercent.innerText = `${percent}%`;

    // Colors, Status, and Feedback logic
    let badgeText = "";
    let badgeBg = "";
    let badgeColor = "";
    let feedbackText = "";
    let circleStroke = "var(--green)";

    if (percent <= 30) {
      badgeText = "Ungenügend (Rot)";
      badgeBg = "var(--amber-soft)";
      badgeColor = "var(--amber)";
      circleStroke = "#d32f2f"; // Premium dark red
      feedbackText = "Achtung! Dein Video wird von College-Trainern nach wenigen Sekunden weggedrückt. Es fehlen kritische Elemente wie Markierungen und schnelle Highlights. Ein vielbeschäftigter Trainer wird dich im Suchbild nicht lange suchen.";
    } else if (percent <= 70) {
      badgeText = "Ausbaufähig (Gelb)";
      badgeBg = "var(--blue-soft)";
      badgeColor = "var(--blue)";
      circleStroke = "var(--blue)";
      feedbackText = "Gute Ansätze! Dein Video enthält wichtige Basics, hat aber noch entscheidende Schwachstellen, die Coaches abschrecken können. Optimiere das Intro und füge zwingend Markierungen hinzu, um deine Klicks zu maximieren.";
    } else {
      badgeText = "Hervorragend (Grün)";
      badgeBg = "var(--green-soft)";
      badgeColor = "var(--green)";
      circleStroke = "var(--green)";
      feedbackText = "Hervorragende Qualität! Dein Video entspricht exakt dem US-Standard: Schnell, präzise und vollkommen fokussiert. Damit wirst du bei deinem eigenständigen Trainer-Outreach eine spürbar höhere Antwortrate erzielen.";
    }

    if (videoScoreCircle) videoScoreCircle.style.stroke = circleStroke;
    if (videoScoreBadge) {
      videoScoreBadge.innerText = badgeText;
      videoScoreBadge.style.backgroundColor = badgeBg;
      videoScoreBadge.style.color = badgeColor;
    }
    if (videoScoreFeedback) videoScoreFeedback.innerText = feedbackText;

    // Update Tips list
    if (videoScoreTips) {
      videoScoreTips.innerHTML = "";
      if (uncheckedTips.length === 0) {
        const li = document.createElement('li');
        li.style.color = "var(--green)";
        li.style.fontWeight = "600";
        li.innerText = "✓ Perfekt! Dein Highlight-Video ist zu 100% startbereit für den Outreach.";
        videoScoreTips.appendChild(li);
      } else {
        // Show top 3 most critical tips (first 3 from the list)
        const maxTips = Math.min(uncheckedTips.length, 3);
        for (let i = 0; i < maxTips; i++) {
          const li = document.createElement('li');
          li.innerText = uncheckedTips[i];
          videoScoreTips.appendChild(li);
        }
        if (uncheckedTips.length > 3) {
          const li = document.createElement('li');
          li.style.color = "var(--faint)";
          li.style.fontStyle = "italic";
          li.innerText = `+ ${uncheckedTips.length - 3} weitere Empfehlungen verfügbar.`;
          videoScoreTips.appendChild(li);
        }
      }
    }
  }

  // Bind events
  if (videoCheckInputs.length > 0) {
    videoCheckInputs.forEach(input => {
      input.addEventListener('change', updateVideoOptimizer);
    });
    // Run initial rendering
    updateVideoOptimizer();
  }

});
