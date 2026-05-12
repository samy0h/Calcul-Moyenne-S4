// Module configuration
const modules = {
    bd1: { name: 'Bases de Données 1', coeff: 3, hasTP: true },
    gl1: { name: 'Génie Logiciel 1', coeff: 3, hasTP: false },
    se1: { name: "Système d'Exploitation 1", coeff: 3, hasTP: true },
    ao2: { name: 'Architecture des Ordinateurs 2', coeff: 3, hasTP: true },
    tg: { name: 'Théorie des Graphes', coeff: 2, hasTP: false },
    pw: { name: 'Programmation Web', coeff: 3, hasTP: true },
    en: { name: 'Anglais', coeff: 1, hasTP: false }
};

// Get all input elements and add event listeners
document.querySelectorAll('.grade-input').forEach(input => {
    input.addEventListener('input', function() {
        // Prevent values above 20
        if (this.value > 20) {
            this.value = 20;
        } else if (this.value < 0) {
            this.value = 0;
        }
        calculateAll();
    });
    input.addEventListener('change', calculateAll);
});

function calculateAll() {
    // Calculate each module's average
    Object.keys(modules).forEach(moduleId => {
        calculateModule(moduleId);
    });
    
    // Calculate final grade
    calculateFinal();
}

function calculateModule(moduleId) {
    const module = modules[moduleId];
    const td = parseFloat(document.querySelector(`input[data-module="${moduleId}"][data-type="td"]`).value) || 0;
    const tp = parseFloat(document.querySelector(`input[data-module="${moduleId}"][data-type="tp"]`)?.value) || 0;
    const exam = parseFloat(document.querySelector(`input[data-module="${moduleId}"][data-type="exam"]`).value) || 0;
    
    let average = 0;
    
    if (module.hasTP) {
        // With TP: 0.2*TD + 0.2*TP + 0.6*Exam
        average = (0.2 * td + 0.2 * tp + 0.6 * exam);
    } else {
        // Without TP: 0.4*TD + 0.6*Exam
        average = (0.4 * td + 0.6 * exam);
    }
    
    // Update average display
    const avgElement = document.querySelector(`.avg[data-module="${moduleId}"]`);
    avgElement.textContent = average.toFixed(2);
    
    // Update status
    const statusElement = document.querySelector(`.status[data-module="${moduleId}"]`);
    statusElement.classList.remove('validated', 'adjustement', 'none');
    
    if (average >= 10) {
        statusElement.textContent = 'VAL';
        statusElement.classList.add('validated');
    } else {
        statusElement.textContent = 'ADJ';
        statusElement.classList.add('adjustement');
    }
}

function calculateFinal() {
    let totalWeightedGrade = 0;
    let totalCoeff = 0;
    
    Object.keys(modules).forEach(moduleId => {
        const module = modules[moduleId];
        const td = parseFloat(document.querySelector(`input[data-module="${moduleId}"][data-type="td"]`).value) || 0;
        const tp = parseFloat(document.querySelector(`input[data-module="${moduleId}"][data-type="tp"]`)?.value) || 0;
        const exam = parseFloat(document.querySelector(`input[data-module="${moduleId}"][data-type="exam"]`).value) || 0;
        
        let average = 0;
        
        if (module.hasTP) {
            average = (0.2 * td + 0.2 * tp + 0.6 * exam);
        } else {
            average = (0.4 * td + 0.6 * exam);
        }
        
        totalWeightedGrade += average * module.coeff;
        totalCoeff += module.coeff;
    });
    
    const finalGrade = totalWeightedGrade / totalCoeff;
    
    // Update final grade display
    const finalGradeElement = document.getElementById('finalGrade');
    finalGradeElement.textContent = finalGrade.toFixed(2);
    
    // Update final status
    const finalStatusElement = document.getElementById('finalStatus');
    finalStatusElement.classList.remove('admitted', 'not-admitted');
    
    if (finalGrade >= 10) {
        finalStatusElement.textContent = 'Admitted';
        finalStatusElement.classList.add('admitted');
    } else {
        finalStatusElement.textContent = 'Not Admitted';
        finalStatusElement.classList.add('not-admitted');
    }
}

// Initial calculation
calculateAll();
