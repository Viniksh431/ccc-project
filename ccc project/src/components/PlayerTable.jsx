import React from 'react';

const roleIcon = (role) => {
    const icons = {
        "Batsman": "🏏",
        "WK-Batsman": "🧤",
        "All-Rounder": "⚡",
        "Wicket Keeper": "🧤",
        "Bowler": "🎯",
    };
    return icons[role] || "🏏";
};

const getRatingColor = (rating) => {
    if (rating >= 90) return "rating-high";
    if (rating >= 80) return "rating-medium";
    return "rating-low";
};

export const PlayerTable = ({ players, title }) => {
    if (!players || players.length === 0) return <p className="empty-state">No players available.</p>;

    return (
        <div className="table-container glass-panel">
            <h2 className="section-title">{title}</h2>
            <div className="table-wrapper">
                <table className="player-table">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Name</th>
                            <th>Role</th>
                            <th>Country</th>
                            <th className="text-right">Cost</th>
                            <th className="text-right">Rating</th>
                            <th className="text-right">Bat</th>
                            <th className="text-right">Bowl</th>
                        </tr>
                    </thead>
                    <tbody>
                        {players.map((p, index) => (
                            <tr key={p.name} className="table-row">
                                <td className="col-index">{index + 1}</td>
                                <td className="col-name">{p.name}</td>
                                <td className="col-role">
                                    <span className="role-icon">{roleIcon(p.role)}</span>
                                    {p.role}
                                </td>
                                <td className="col-country">{p.country}</td>
                                <td className="col-cost text-right">₹{p.cost}Cr</td>
                                <td className={`col-rating text-right ${getRatingColor(p.rating)}`}>{p.rating}</td>
                                <td className="col-stats text-right">{p.bat}</td>
                                <td className="col-stats text-right">{p.bowl}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
