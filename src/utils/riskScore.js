export function calcRiskScore(factory) {
    let score = 20; // Base score

    if (factory.pol) {
        score += 25; // General pollution flag
        if (factory.pol.includes('CRITICAL') || factory.pol.includes('Carcinogen')) score += 25;
        if (factory.pol.includes('Priority-I')) score += 15;
    }

    if (factory.gov) score += 15; // Regulatory flags

    return Math.min(score, 100);
}
