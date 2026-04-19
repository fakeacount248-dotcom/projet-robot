export function analyzeRobotAngles(angles) {
    let safety = "Normal";
    let message = "Analyse IA : Paramètres optimaux";

    if (angles) {
        if (
            Math.abs(angles.link_1) > 140 ||
            Math.abs(angles.link_4) > 140
        ) {
            safety = "Avertissement";
            message = "Angle critique détecté";
        }
    }

    return { safety, message };
}

export function getRobotDashboardData(angles) {
    const tempBase = 35;
    const powerBase = 120;

    const temperature = tempBase + Math.floor(Math.random() * 5);
    const power = powerBase + Math.floor(Math.random() * 20);

    return {
        temperature: temperature,
        power: power,
        status: "Actif"
    };
}
