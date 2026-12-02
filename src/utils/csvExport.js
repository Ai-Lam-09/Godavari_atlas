function csvField(value) {
    if (value === null || value === undefined) return '""';
    return `"${String(value).replace(/"/g, '""')}"`;
}

export function exportCSV(factories) {
    const lines = ["Name,State,District,Category,Industry Type,Waste Type,Distance to Godavari (km),Latitude,Longitude,Address"];
    factories.forEach(f => {
        lines.push([
            csvField(f.name),
            csvField(f.state),
            csvField(f.district),
            csvField(f.category),
            csvField(f.industry_type),
            csvField(f.waste_type),
            csvField(f.distance_to_godavari_km),
            csvField(f.lat),
            csvField(f.lng),
            csvField(f.address)
        ].join(','));
    });
    const csv = lines.join('\n') + '\n';
    const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Godavari_Factories_Export.csv';
    a.click();
    URL.revokeObjectURL(url);
}
