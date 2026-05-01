export const getPlayerPool = () => {
    return [
        // Batsmen
        { name: "Virat Kohli", cost: 15, rating: 95, role: "Batsman", country: "India", bat: 95, bowl: 10, field: 90 },
        { name: "Rohit Sharma", cost: 14, rating: 92, role: "Batsman", country: "India", bat: 92, bowl: 15, field: 85 },
        { name: "David Warner", cost: 12, rating: 88, role: "Batsman", country: "Australia", bat: 88, bowl: 5, field: 82 },
        { name: "Kane Williamson", cost: 11, rating: 87, role: "Batsman", country: "New Zealand", bat: 87, bowl: 20, field: 80 },
        { name: "Babar Azam", cost: 13, rating: 90, role: "Batsman", country: "Pakistan", bat: 90, bowl: 5, field: 83 },
        { name: "Steve Smith", cost: 10, rating: 85, role: "Batsman", country: "Australia", bat: 85, bowl: 18, field: 78 },
        { name: "Shubman Gill", cost: 8, rating: 80, role: "Batsman", country: "India", bat: 80, bowl: 5, field: 85 },
        { name: "KL Rahul", cost: 11, rating: 83, role: "WK-Batsman", country: "India", bat: 83, bowl: 0, field: 88 },

        // All-Rounders
        { name: "Ben Stokes", cost: 14, rating: 93, role: "All-Rounder", country: "England", bat: 85, bowl: 80, field: 90 },
        { name: "Hardik Pandya", cost: 13, rating: 88, role: "All-Rounder", country: "India", bat: 80, bowl: 75, field: 85 },
        { name: "Shakib Al Hasan", cost: 9, rating: 84, role: "All-Rounder", country: "Bangladesh", bat: 75, bowl: 82, field: 78 },
        { name: "Ravindra Jadeja", cost: 12, rating: 89, role: "All-Rounder", country: "India", bat: 72, bowl: 85, field: 95 },
        { name: "Marcus Stoinis", cost: 7, rating: 76, role: "All-Rounder", country: "Australia", bat: 74, bowl: 70, field: 80 },
        { name: "Mitchell Marsh", cost: 8, rating: 78, role: "All-Rounder", country: "Australia", bat: 76, bowl: 72, field: 78 },

        // Wicket Keepers
        { name: "MS Dhoni", cost: 12, rating: 91, role: "Wicket Keeper", country: "India", bat: 80, bowl: 0, field: 98 },
        { name: "Jos Buttler", cost: 13, rating: 90, role: "Wicket Keeper", country: "England", bat: 88, bowl: 0, field: 90 },
        { name: "Rishabh Pant", cost: 11, rating: 85, role: "Wicket Keeper", country: "India", bat: 83, bowl: 0, field: 87 },
        { name: "Quinton de Kock", cost: 9, rating: 82, role: "Wicket Keeper", country: "S. Africa", bat: 80, bowl: 0, field: 85 },

        // Bowlers
        { name: "Jasprit Bumrah", cost: 14, rating: 95, role: "Bowler", country: "India", bat: 10, bowl: 95, field: 80 },
        { name: "Pat Cummins", cost: 13, rating: 92, role: "Bowler", country: "Australia", bat: 25, bowl: 92, field: 82 },
        { name: "Mitchell Starc", cost: 11, rating: 88, role: "Bowler", country: "Australia", bat: 20, bowl: 88, field: 78 },
        { name: "Kagiso Rabada", cost: 10, rating: 87, role: "Bowler", country: "S. Africa", bat: 18, bowl: 87, field: 75 },
        { name: "Shaheen Afridi", cost: 9, rating: 85, role: "Bowler", country: "Pakistan", bat: 12, bowl: 85, field: 72 },
        { name: "Trent Boult", cost: 8, rating: 83, role: "Bowler", country: "New Zealand", bat: 15, bowl: 83, field: 74 },
        { name: "Ravichandran Ashwin", cost: 10, rating: 86, role: "Bowler", country: "India", bat: 35, bowl: 86, field: 70 },
        { name: "Adil Rashid", cost: 6, rating: 75, role: "Bowler", country: "England", bat: 20, bowl: 75, field: 70 },
        { name: "Yuzvendra Chahal", cost: 7, rating: 78, role: "Bowler", country: "India", bat: 8, bowl: 78, field: 72 },
        { name: "Wanindu Hasaranga", cost: 8, rating: 80, role: "Bowler", country: "Sri Lanka", bat: 30, bowl: 80, field: 75 },
    ];
};

export const knapsack = (players, budget, maxPlayers = 11) => {
    // Step 1: Mandatory role picks
    const mandatory = [];
    const mandatoryRoles = { "Batsman": 3, "Wicket Keeper": 1, "All-Rounder": 2, "Bowler": 4 };
    let remainingBudget = budget;

    for (const [role, count] of Object.entries(mandatoryRoles)) {
        let pool = players.filter(p => {
            const roleMatch = role === "Batsman" ? ["Batsman", "WK-Batsman"].includes(p.role) :
                              role === "Wicket Keeper" ? ["Wicket Keeper"].includes(p.role) :
                              role === "All-Rounder" ? ["All-Rounder"].includes(p.role) :
                              ["Bowler"].includes(p.role);
            return roleMatch && p.cost <= remainingBudget;
        }).sort((a, b) => b.rating - a.rating);

        let picked = 0;
        for (const p of pool) {
            if (picked >= count) break;
            if (!mandatory.some(m => m.name === p.name) && p.cost <= remainingBudget) {
                mandatory.push(p);
                remainingBudget -= p.cost;
                picked += 1;
            }
        }
    }

    // Step 2: DP on remaining players to fill up to 11
    const remainingPlayers = players.filter(p => !mandatory.some(m => m.name === p.name));
    const slotsLeft = maxPlayers - mandatory.length;
    const n = remainingPlayers.length;
    const W = remainingBudget;

    // dp[i][w] = {rating: 0, count: 0}
    const dp = Array(n + 1).fill(null).map(() => Array(W + 1).fill(null).map(() => ({rating: 0, count: 0})));
    const chose = Array(n + 1).fill(null).map(() => Array(W + 1).fill(false));

    for (let i = 1; i <= n; i++) {
        const cost = remainingPlayers[i - 1].cost;
        const rating = remainingPlayers[i - 1].rating;
        for (let w = 0; w <= W; w++) {
            const prevRating = dp[i - 1][w].rating;
            dp[i][w] = { ...dp[i - 1][w] };
            chose[i][w] = false;
            
            if (cost <= w) {
                const newRating = dp[i - 1][w - cost].rating + rating;
                const newCount = dp[i - 1][w - cost].count + 1;
                
                if (newCount <= slotsLeft && newRating > prevRating) {
                    dp[i][w] = { rating: newRating, count: newCount };
                    chose[i][w] = true;
                }
            }
        }
    }

    const extra = [];
    let w = W;
    for (let i = n; i > 0; i--) {
        if (chose[i][w]) {
            extra.push(remainingPlayers[i - 1]);
            w -= remainingPlayers[i - 1].cost;
        }
    }

    const selected = [...mandatory, ...extra];
    const notSelected = players.filter(p => !selected.some(s => s.name === p.name));
    const totalRating = selected.reduce((sum, p) => sum + p.rating, 0);

    return { totalRating, selected, notSelected };
};

export const greedySuggestion = (notSelected, remainingBudget) => {
    if (!notSelected || notSelected.length === 0) {
        return "Perfect squad selected!";
    }

    const ranked = [...notSelected].sort((a, b) => (b.rating / b.cost) - (a.rating / a.cost));
    const top = ranked[0];
    const ratio = top.rating / top.cost;
    const short = top.cost - remainingBudget;

    let tip = `Best available: ${top.name} (${top.role}) — Rating/Cost ratio: ${ratio.toFixed(1)}. `;
    if (short > 0) {
        tip += `Need ₹${short}Cr more to afford them.`;
    } else {
        tip += `You can still afford them with ₹${remainingBudget}Cr remaining!`;
    }
    return tip;
};

export const checkTeamBalance = (selected) => {
    const roles = { batsmen: 0, allrounders: 0, keepers: 0, bowlers: 0 };
    for (const p of selected) {
        const r = p.role;
        if (r === "Batsman" || r === "WK-Batsman") roles.batsmen += 1;
        else if (r === "All-Rounder") roles.allrounders += 1;
        else if (r === "Wicket Keeper") roles.keepers += 1;
        else if (r === "Bowler") roles.bowlers += 1;
    }

    const issues = [];
    if (roles.batsmen < 3) issues.push(`Need at least 3 batsmen (have ${roles.batsmen})`);
    if (roles.keepers < 1) issues.push(`Need at least 1 wicket keeper (have ${roles.keepers})`);
    if (roles.bowlers < 4) issues.push(`Need at least 4 bowlers (have ${roles.bowlers})`);

    return { roles, issues };
};
