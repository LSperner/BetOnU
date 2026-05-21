/**
 * ========================================================================
 *   BetOnU BUDGET CALCULATOR – INTERACTIVE ENGINE
 *   ---------------------------------------------------------------------
 *   Author: WebPrototypeDeveloper (BetOnU Systems)
 *   Language: Modern Vanilla ES6 JavaScript
 *   
 *   This script runs in the browser, performing real-time budget
 *   computations, updating visual charts, and modifying the traffic-light
 *   status badge along with encouraging German recruiting advice.
 * 
 *   Well-commented so non-technical founders can edit texts and rules.
 * ========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    // -----------------------------------------------------------------
    // 1. SELECTING DOM ELEMENTS
    // -----------------------------------------------------------------
    // Inputs
    const costInput = document.getElementById('total-cost');
    const athleticInput = document.getElementById('athletic-scholarship');
    const athleticTypeSelect = document.getElementById('athletic-type');
    const athleticSymbol = document.getElementById('athletic-symbol');
    const academicInput = document.getElementById('academic-scholarship');
    const otherInput = document.getElementById('other-aid');
    const budgetInput = document.getElementById('family-budget');
    
    // Helper Labels
    const athleticNote = document.getElementById('athletic-converted-note');

    // Outputs
    const outOfPocketEl = document.getElementById('out-of-pocket');
    const total4YearsEl = document.getElementById('total-4-years');
    const statusBadgeEl = document.getElementById('status-badge');
    const adviceBoxEl = document.getElementById('advice-box');
    const adviceTitleEl = document.getElementById('advice-title');
    const adviceTextEl = document.getElementById('advice-text');

    // Visual Charts Segments
    const barAthletic = document.getElementById('bar-athletic');
    const barAcademic = document.getElementById('bar-academic');
    const barOther = document.getElementById('bar-other');
    const barEigenanteil = document.getElementById('bar-eigenanteil');

    // Legend Values
    const legendAthleticVal = document.getElementById('legend-athletic-val');
    const legendAthleticPct = document.getElementById('legend-athletic-pct');
    const legendAcademicVal = document.getElementById('legend-academic-val');
    const legendAcademicPct = document.getElementById('legend-academic-pct');
    const legendOtherVal = document.getElementById('legend-other-val');
    const legendOtherPct = document.getElementById('legend-other-pct');
    const legendEigenanteilVal = document.getElementById('legend-eigenanteil-val');
    const legendEigenanteilPct = document.getElementById('legend-eigenanteil-pct');

    // Budget Comparison elements
    const comparisonFill = document.getElementById('comparison-fill');
    const comparisonEigenanteilVal = document.getElementById('comparison-eigenanteil-val');
    const comparisonBudgetVal = document.getElementById('comparison-budget-val');

    // State tracker for smart conversion
    let lastAthleticType = 'usd';

    // -----------------------------------------------------------------
    // 2. HELPER FUNCTIONS
    // -----------------------------------------------------------------
    /**
     * Formats a raw number as a localized US Dollar string in German style
     * E.g. 45000 -> "45.000 $"
     */
    const formatCurrency = (value) => {
        return new Intl.NumberFormat('de-DE', {
            style: 'currency',
            currency: 'USD',
            maximumFractionDigits: 0
        }).format(value);
    };

    /**
     * Dynamically flips layout of athletic input between prefix ($) and suffix (%)
     */
    const updateAthleticInputLayout = () => {
        const wrapper = athleticInput.parentElement;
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

    // -----------------------------------------------------------------
    // 3. MAIN COMPUTATION LOGIC
    // -----------------------------------------------------------------
    const calculate = () => {
        // Read input values (fallback to 0 if input is empty or invalid)
        const cost = parseFloat(costInput.value) || 0;
        const academic = parseFloat(academicInput.value) || 0;
        const other = parseFloat(otherInput.value) || 0;
        const budget = parseFloat(budgetInput.value) || 0;
        
        let athleticInputVal = parseFloat(athleticInput.value) || 0;
        
        let athleticUSD = 0;
        let athleticPercent = 0;

        // Perform athletic scholarship conversion
        if (athleticTypeSelect.value === 'percent') {
            // Clamp percentage between 0 and 100
            athleticPercent = Math.min(Math.max(athleticInputVal, 0), 100);
            athleticUSD = (athleticPercent / 100) * cost;
            athleticNote.innerHTML = `Entspricht <strong>${formatCurrency(athleticUSD)}</strong> pro Jahr`;
        } else {
            athleticUSD = Math.max(athleticInputVal, 0);
            athleticPercent = cost > 0 ? Math.round((athleticUSD / cost) * 100) : 0;
            athleticNote.innerHTML = `Entspricht <strong>${athleticPercent}%</strong> der Gesamtkosten`;
        }

        // Total Scholarships and Financial Aid combined
        const totalAid = athleticUSD + academic + other;
        
        // Annual out-of-pocket (Eigenanteil) can be negative if scholarships exceed cost
        const rawOutOfPocket = cost - totalAid;
        const outOfPocket = Math.max(rawOutOfPocket, 0);
        
        // 4-year total cost
        const total4Years = outOfPocket * 4;

        // Determine Status based on outOfPocket vs Family Budget
        let status = 'GREEN';
        let statusText = 'Im Budget';
        let statusClass = 'status-green';

        if (outOfPocket > budget) {
            // Yellow status is defined as out-of-pocket being up to 15% higher than budget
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

        // Check if player has achieved a "Full Ride" (or surplus)
        if (rawOutOfPocket <= 0 && cost > 0) {
            status = 'FULL_RIDE';
            statusText = 'Vollstipendium!';
            statusClass = 'status-green-glow';
        }

        // -------------------------------------------------------------
        // 4. UPDATE STATS & BADGE UI
        // -------------------------------------------------------------
        outOfPocketEl.textContent = formatCurrency(outOfPocket);
        total4YearsEl.textContent = formatCurrency(total4Years);
        
        statusBadgeEl.textContent = statusText;
        statusBadgeEl.className = `status-badge ${statusClass}`;

        // -------------------------------------------------------------
        // 5. UPDATE EXPLANATORY GERMAN ADVICE
        // -------------------------------------------------------------
        let adviceTitle = '';
        let adviceText = '';

        if (status === 'FULL_RIDE') {
            adviceTitle = 'Wahnsinn! Ein Full-Ride!';
            adviceText = `Dein berechneter Eigenanteil ist <strong>$0</strong>. Das bedeutet, deine Stipendien decken die kompletten Kosten der Uni (oder übertreffen sie sogar!). Das ist der absolute Traum jedes College-Spielers. Mach dich an die Arbeit: Optimiere deine Bewerbung und dein Highlight-Video, um Coaches davon zu überzeugen, dass du dieses Stipendium wert bist. <strong>Bet on yourself!</strong>`;
            adviceBoxEl.style.backgroundColor = 'rgba(199, 157, 62, 0.08)';
            adviceBoxEl.style.borderColor = 'rgba(199, 157, 62, 0.3)';
        } else if (status === 'GREEN') {
            adviceTitle = 'Finanziell voll im grünen Bereich!';
            adviceText = `Super Neuigkeiten für dich und deine Familie! Der jährliche Eigenanteil von <strong>${formatCurrency(outOfPocket)}</strong> liegt voll im Rahmen deines maximalen Budgets von <strong>${formatCurrency(budget)}</strong>. Diese Uni ist finanziell absolut realistisch für euch. Konzentriere dich jetzt darauf, dein sportliches und akademisches Profil weiter zu schärfen und proaktiv mit den Coaches in Kontakt zu treten, um dieses Wunschangebot zu sichern!`;
            adviceBoxEl.style.backgroundColor = 'rgba(199, 157, 62, 0.05)';
            adviceBoxEl.style.borderColor = 'rgba(199, 157, 62, 0.2)';
        } else if (status === 'YELLOW') {
            adviceTitle = 'Kappe in Reichweite – Dranbleiben!';
            adviceText = `Dein Eigenanteil liegt mit <strong>${formatCurrency(outOfPocket)}</strong> leicht über eurem geplanten Budget von <strong>${formatCurrency(budget)}</strong>. Das ist eine absolut realistische Lücke (unter 15%)! Im US-College-System kannst du diese Differenz oft durch Verhandlungen mit dem Coach, zusätzliche akademische Teilstipendien, sonstige Zuschüsse oder einen On-Campus-Nebenjob (bis zu 20 Std./Woche erlaubt) schließen. Sei proaktiv, präsentiere dich professionell und versuche, dein Sportstipendium durch Leistung zu maximieren!`;
            adviceBoxEl.style.backgroundColor = 'rgba(255, 214, 0, 0.05)';
            adviceBoxEl.style.borderColor = 'rgba(255, 214, 0, 0.2)';
        } else { // RED
            adviceTitle = 'Achtung: Budgetgrenze überschritten';
            adviceText = `Der berechnete Eigenanteil von <strong>${formatCurrency(outOfPocket)}</strong> überschreitet euer geplantes Budget von <strong>${formatCurrency(budget)}</strong> um mehr als 15%. Das ist kein Grund, den Kopf in den Sand zu stecken, aber es fordert strategisches Handeln: <br><br>
            1) Suche gezielt nach Universitäten mit niedrigeren Grundkosten (z.B. in anderen Divisionen oder Regionen). <br>
            2) Verbessere deinen Notendurchschnitt (GPA) und deine Testergebnisse, um höhere akademische Stipendien freizuschalten. <br>
            3) Starte ein noch intensiveres Outreach-Programm an Coaches, um ein höheres Sportstipendium herauszuholen. <br><br>
            Nimm dein Schicksal selbst in die Hand – <strong>Bet on yourself!</strong>`;
            adviceBoxEl.style.backgroundColor = 'rgba(255, 61, 113, 0.05)';
            adviceBoxEl.style.borderColor = 'rgba(255, 61, 113, 0.2)';
        }

        adviceTitleEl.textContent = adviceTitle;
        adviceTextEl.innerHTML = adviceText;

        // -------------------------------------------------------------
        // 6. UPDATE VISUAL CHARTS
        // -------------------------------------------------------------
        updateCharts(cost, athleticUSD, academic, other, outOfPocket, budget);
    };

    /**
     * Updates widths and labels of the visualization charts based on the calculated stats
     */
    const updateCharts = (cost, athletic, academic, other, eigenanteil, budget) => {
        // If cost is 0, empty charts
        if (cost <= 0) {
            barAthletic.style.width = '0%';
            barAcademic.style.width = '0%';
            barOther.style.width = '0%';
            barEigenanteil.style.width = '0%';
            
            legendAthleticVal.textContent = '$0';
            legendAthleticPct.textContent = '0%';
            legendAcademicVal.textContent = '$0';
            legendAcademicPct.textContent = '0%';
            legendOtherVal.textContent = '$0';
            legendOtherPct.textContent = '0%';
            legendEigenanteilVal.textContent = '$0';
            legendEigenanteilPct.textContent = '0%';
            
            comparisonFill.style.width = '0%';
            comparisonEigenanteilVal.textContent = '$0';
            comparisonBudgetVal.textContent = '$0';
            return;
        }

        // Calculate exact percentages relative to total cost
        const athleticPct = (athletic / cost) * 100;
        const academicPct = (academic / cost) * 100;
        const otherPct = (other / cost) * 100;
        const eigenanteilPct = (eigenanteil / cost) * 100;

        // Set widths for the Stacked Breakdown Bar
        barAthletic.style.width = `${athleticPct}%`;
        barAcademic.style.width = `${academicPct}%`;
        barOther.style.width = `${otherPct}%`;
        barEigenanteil.style.width = `${eigenanteilPct}%`;

        // Smart text manager: Hide labels inside segments if they are too thin (prevent text overlapping)
        const checkTextOverlap = (element, percentage, shortLabel) => {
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

        // Update Legend Labels Text
        legendAthleticVal.textContent = formatCurrency(athletic);
        legendAthleticPct.textContent = `${Math.round(athleticPct)}%`;
        
        legendAcademicVal.textContent = formatCurrency(academic);
        legendAcademicPct.textContent = `${Math.round(academicPct)}%`;
        
        legendOtherVal.textContent = formatCurrency(other);
        legendOtherPct.textContent = `${Math.round(otherPct)}%`;
        
        legendEigenanteilVal.textContent = formatCurrency(eigenanteil);
        legendEigenanteilPct.textContent = `${Math.round(eigenanteilPct)}%`;

        // Dynamically shift visual color of Eigenanteil segment in chart based on budget matching
        let stateColor = 'var(--color-status-green)';
        if (eigenanteil > budget) {
            if (eigenanteil <= budget * 1.15) {
                stateColor = 'var(--color-status-yellow)';
            } else {
                stateColor = 'var(--color-status-red)';
            }
        }
        
        // Apply status colors to Eigenanteil bar & its indicator dots
        barEigenanteil.style.backgroundColor = stateColor;
        const eigenDots = document.querySelectorAll('.eigenanteil-dot');
        eigenDots.forEach(dot => {
            dot.style.backgroundColor = stateColor;
        });

        // -------------------------------------------------------------
        // BUDGET COMPARISON FILL COMPUTATIONS (Robust Visual Layout)
        // -------------------------------------------------------------
        // Reference layout: The budget marker is absolute fixed at 80% width.
        // If out-of-pocket equals budget, fill bar sits exactly at 80%.
        // If out-of-pocket is 50% of budget, fill bar sits at 40%.
        // If out-of-pocket is 125% of budget, fill bar overflows to 100%.
        let fillPct = 0;
        if (budget > 0) {
            fillPct = (eigenanteil / budget) * 80;
        } else if (eigenanteil > 0) {
            fillPct = 100;
        }

        // Clamp fill between 0% and 100%
        const clampedFillPct = Math.min(Math.max(fillPct, 0), 100);
        comparisonFill.style.width = `${clampedFillPct}%`;

        // Update comparison labels
        comparisonEigenanteilVal.textContent = formatCurrency(eigenanteil);
        comparisonBudgetVal.textContent = formatCurrency(budget);

        // Adjust comparison fill glowing color based on state
        if (eigenanteil <= budget) {
            comparisonFill.style.backgroundColor = 'var(--color-status-green)';
            comparisonFill.style.boxShadow = 'var(--shadow-glow-green)';
        } else if (eigenanteil <= budget * 1.15) {
            comparisonFill.style.backgroundColor = 'var(--color-status-yellow)';
            comparisonFill.style.boxShadow = 'var(--shadow-glow-yellow)';
        } else {
            comparisonFill.style.backgroundColor = 'var(--color-status-red)';
            comparisonFill.style.boxShadow = 'var(--shadow-glow-red)';
        }
    };

    // -----------------------------------------------------------------
    // 7. INTERACTIVE INPUT HANDLERS & CONVERSIONS
    // -----------------------------------------------------------------
    
    // Listen for currency unit selection change (USD vs Percent)
    athleticTypeSelect.addEventListener('change', () => {
        const cost = parseFloat(costInput.value) || 0;
        let value = parseFloat(athleticInput.value) || 0;

        // Auto-convert values during switch to keep state clean & intuitive
        if (athleticTypeSelect.value === 'percent' && lastAthleticType === 'usd') {
            // USD -> Percent
            if (cost > 0) {
                value = Math.round((value / cost) * 100);
            } else {
                value = 0;
            }
            athleticInput.value = Math.min(Math.max(value, 0), 100);
            lastAthleticType = 'percent';
        } else if (athleticTypeSelect.value === 'usd' && lastAthleticType === 'percent') {
            // Percent -> USD
            value = Math.round((value / 100) * cost);
            athleticInput.value = Math.max(value, 0);
            lastAthleticType = 'usd';
        }

        // Update prefix/suffix styling layouts & run calculation
        updateAthleticInputLayout();
        calculate();
    });

    // Reactive input listeners for real-time calculations as they type
    const liveInputs = [costInput, athleticInput, academicInput, otherInput, budgetInput];
    liveInputs.forEach(input => {
        input.addEventListener('input', () => {
            // Basic sanitization (prevent negative values via typed inputs)
            if (parseFloat(input.value) < 0) {
                input.value = 0;
            }
            
            // Limit athletic percentage input to 100 if percent mode is active
            if (input === athleticInput && athleticTypeSelect.value === 'percent') {
                if (parseFloat(input.value) > 100) {
                    input.value = 100;
                }
            }
            
            calculate();
        });
    });

    // -----------------------------------------------------------------
    // 8. INITIAL PREPARATION
    // -----------------------------------------------------------------
    updateAthleticInputLayout();
    calculate();
});
