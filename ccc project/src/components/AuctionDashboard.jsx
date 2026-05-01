import React from 'react';
import { PlayerTable } from './PlayerTable';
import { checkTeamBalance, greedySuggestion } from '../logic/engine';

const StatCard = ({ title, value, type }) => (
    <div className={`stat-card glass-panel stat-${type}`}>
        <h3 className="stat-title">{title}</h3>
        <p className={`stat-value value-${type}`}>{value}</p>
    </div>
);

export const AuctionDashboard = ({ budget, maxRating, selected, notSelected }) => {
    const totalSpent = selected.reduce((sum, p) => sum + p.cost, 0);
    const remaining = budget - totalSpent;
    const avgRating = selected.length > 0 ? (selected.reduce((sum, p) => sum + p.rating, 0) / selected.length).toFixed(1) : 0;
    
    const { roles, issues } = checkTeamBalance(selected);
    const suggestion = greedySuggestion(notSelected, remaining);
    const budgetPct = Math.min((totalSpent / budget) * 100, 100);

    return (
        <div className="dashboard-container fade-in">
            {/* Header Section */}
            <div className="dashboard-header">
                <h2 className="gradient-text">✅ Your Selected Team</h2>
                <div className="header-divider"></div>
            </div>

            {/* Stats Grid */}
            <div className="stats-grid">
                <StatCard title="Total Spent" value={`₹${totalSpent} Cr`} type="spent" />
                <StatCard title="Remaining" value={`₹${remaining} Cr`} type="remaining" />
                <StatCard title="Total Rating" value={maxRating} type="rating" />
                <StatCard title="Avg Rating" value={avgRating} type="avg" />
            </div>

            {/* Budget Progress Bar */}
            <div className="progress-container glass-panel">
                <div 
                    className="progress-bar"
                    style={{ width: `${budgetPct}%` }}
                >
                    {budgetPct > 10 && <span className="progress-text">{budgetPct.toFixed(1)}%</span>}
                </div>
            </div>

            {/* Team Composition & Balance */}
            <div className="composition-grid">
                <div className="composition-card glass-panel">
                    <h3 className="card-title">Team Composition</h3>
                    <div className="role-row">
                        <span>🏏 Batsmen</span>
                        <span className="role-count">{roles.batsmen}</span>
                    </div>
                    <div className="role-row">
                        <span>⚡ All-Rounders</span>
                        <span className="role-count">{roles.allrounders}</span>
                    </div>
                    <div className="role-row">
                        <span>🧤 Wicket Keepers</span>
                        <span className="role-count">{roles.keepers}</span>
                    </div>
                    <div className="role-row">
                        <span>🎯 Bowlers</span>
                        <span className="role-count">{roles.bowlers}</span>
                    </div>
                </div>

                <div className="warnings-container">
                    {issues.length > 0 ? (
                        <div className="warning-card">
                            <h3><span className="icon">⚠️</span> Balance Warnings</h3>
                            <ul>
                                {issues.map((issue, idx) => <li key={idx}>{issue}</li>)}
                            </ul>
                        </div>
                    ) : (
                        <div className="success-card">
                            <div className="icon large pulse">✨</div>
                            <h3>Balanced Team</h3>
                            <p>All role requirements met!</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Selected Players */}
            <PlayerTable players={selected} title="Playing XI" />

            {/* Greedy Suggestion */}
            <div className="suggestion-card">
                <div className="icon large bounce">💡</div>
                <div className="suggestion-content">
                    <h3>Smart Pick Suggestion</h3>
                    <p>{suggestion}</p>
                </div>
            </div>

            {/* Not Selected (Top 8) */}
            {notSelected.length > 0 && (
                <div className="not-selected-section">
                    <PlayerTable players={notSelected.slice(0, 8)} title="Not Selected (Budget constraints/Limit reached)" />
                </div>
            )}
        </div>
    );
};
