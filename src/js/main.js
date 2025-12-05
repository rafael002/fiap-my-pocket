document.addEventListener('DOMContentLoaded', function() {
    
    // Month Navigation
    const currentMonthEl = document.getElementById('currentMonth');
    const prevMonthBtn = document.getElementById('prevMonth');
    const nextMonthBtn = document.getElementById('nextMonth');
    
    let currentDate = new Date();
    
    function formatCurrency(value) {
        return value.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    }
    
    function updateTotalGastos() {
        const totalGastosEl = document.getElementById('totalGastos');
        if (!totalGastosEl) return;
        const monthIndex = currentDate.getMonth();
        const baseValue = 3201;
        const variation = (monthIndex % 3) * 500; // Variação simples para exemplo
        const totalValue = baseValue + variation;
        
        totalGastosEl.textContent = formatCurrency(totalValue);
    }
    
    function updateMonthDisplay() {
        const monthAbbr = [
            'Jan', 'Fev', 'Mar',
            'Abr', 'Mai', 'Jun',
            'Jul', 'Ago', 'Set',
            'Out', 'Nov', 'Dez'
        ];
        
        // avoiding giant line :D 
        const monthName = monthAbbr[currentDate.getMonth()];
        const year = currentDate.getFullYear().toString().slice(-2); // Últimos 2 dígitos do ano
        
        if (currentMonthEl) {
            currentMonthEl.textContent = `${monthName}/${year}`;
        }
        
        updateTotalGastos();
        updateChart();
    }
    
    if (prevMonthBtn) {
        prevMonthBtn.addEventListener('click', function() {
            currentDate.setMonth(currentDate.getMonth() - 1);
            updateMonthDisplay();
        });
    }
    
    if (nextMonthBtn) {
        nextMonthBtn.addEventListener('click', function() {
            currentDate.setMonth(currentDate.getMonth() + 1);
            updateMonthDisplay();
        });
    }
    
    // Dashboard Chart - Pizza time!
    function updateChart() {
        const canvas = document.getElementById('dashboardChart');
        if (!canvas) return;

        canvas.width = 250;
        canvas.height = 250;
        
        const ctx = canvas.getContext('2d');
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const radius = Math.min(centerX, centerY) - 10;
    
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let currentAngle = -Math.PI / 2;
        
        // Mockzão maroto
        [
            { label: 'Recebidos', value: 40, color: '#0d6efd' },
            { label: 'Investir', value: 25, color: '#198754' },
            { label: 'Planejar', value: 20, color: '#ffc107' },
            { label: 'Gastos', value: 15, color: '#dc3545' }
        ].forEach(item => {
            const sliceAngle = (item.value / 100) * 2 * Math.PI;
            
            // Draw slice
            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
            ctx.closePath();
            ctx.fillStyle = item.color;
            ctx.fill();
            
            // slice whte border
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 2;
            ctx.stroke();
            currentAngle += sliceAngle;
        });
    }
    
    // Init
    updateMonthDisplay();
    updateTotalGastos();
});

