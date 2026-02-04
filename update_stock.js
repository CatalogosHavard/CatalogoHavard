const fs = require('fs');

// Lista de tus productos (puedes leerla de otro JSON si ya lo tienes)
const productos = [
    { sku: "MLA123456789", label: "Producto A" },
    { sku: "MLA987654321", label: "Producto B" }
];

async function fetchStock() {
    const resultados = [];

    for (const p of productos) {
        try {
            const response = await fetch(`https://api.mercadolibre.com/items/${p.sku}`);
            const data = await response.json();
            
            resultados.push({
                sku: p.sku,
                stock: data.available_quantity || 0,
                last_updated: new Date().toISOString()
            });
        } catch (error) {
            console.error(`Error con ${p.sku}:`, error);
        }
    }

    // Guardar el resultado en el JSON que leerá InDesign
    fs.writeFileSync('stock.json', JSON.stringify(resultados, null, 2));
    console.log("Archivo stock.json actualizado.");
}

fetchStock();
