/**
 * Generador de gráficas usando Chart.js
 */

const { ChartJSNodeCanvas } = require('chartjs-node-canvas');

const width = 800;
const height = 600;
const chartJSNodeCanvas = new ChartJSNodeCanvas({ 
    width, 
    height,
    backgroundColour: 'white'
});

async function generarGraficaBase64(tipo, datos) {
    try {
        // Convertir tipo 'column' a 'bar' para Chart.js
        const chartType = tipo === 'column' ? 'bar' : tipo;
        
        const configuration = crearConfiguracionGrafica(chartType, datos, tipo === 'bar');
        const buffer = await chartJSNodeCanvas.renderToBuffer(configuration);
        const base64 = buffer.toString('base64');
        return `data:image/png;base64,${base64}`;
    } catch (error) {
        console.error('Error generando gráfica:', error);
        return null;
    }
}

function crearConfiguracionGrafica(chartType, datos, esHorizontal) {
    const labels = datos.map(d => d.category || d.time || 'Sin etiqueta');
    const values = datos.map(d => d.value || 0);
    
    const colores = [
        '#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6',
        '#ec4899', '#14b8a6', '#f97316', '#6366f1', '#84cc16'
    ];
    
    const config = {
        type: chartType,
        data: {
            labels: labels,
            datasets: [{
                label: 'Valores',
                data: values,
                backgroundColor: colores.slice(0, datos.length),
                borderColor: colores.slice(0, datos.length),
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: chartType === 'pie',
                    position: 'right'
                },
                title: {
                    display: true,
                    text: obtenerTituloGrafico(chartType, esHorizontal),
                    font: { size: 20, weight: 'bold' }
                }
            },
            scales: chartType !== 'pie' ? {
                x: {
                    beginAtZero: true,
                    grid: { display: true }
                },
                y: {
                    beginAtZero: true,
                    grid: { display: true }
                }
            } : {}
        }
    };
    
    // Para barras horizontales
    if (esHorizontal && chartType === 'bar') {
        config.options.indexAxis = 'y';
    }
    
    return config;
}

function obtenerTituloGrafico(tipo, esHorizontal) {
    if (tipo === 'bar' && esHorizontal) return 'Gráfico de Barras Horizontales';
    if (tipo === 'bar') return 'Gráfico de Columnas';
    if (tipo === 'line') return 'Gráfico de Líneas';
    if (tipo === 'pie') return 'Gráfico Circular';
    return 'Gráfico';
}

module.exports = {
    generarGraficaBase64
};