import React, { useState } from 'react';
import { getPlayerPool, knapsack } from './logic/engine';
import { PlayerTable } from './components/PlayerTable';
import { AuctionDashboard } from './components/AuctionDashboard';
import './index.css';

function App() {
    const [players] = useState(getPlayerPool());
    const [budgetInput, setBudgetInput] = useState('');
    const [results, setResults] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleRunAuction = (e) => {
        e.preventDefault();
        const budget = parseInt(budgetInput, 10);
        if (isNaN(budget) || budget <= 0) {
            alert("Please enter a valid budget greater than 0");
            return;
        }

        setIsLoading(true);
        // Simulate a slight delay for premium feel
        setTimeout(() => {
            const result = knapsack(players, budget, 11);
            setResults({ ...result, budget });
            setIsLoading(false);
        }, 800);
    };

    const totalPoolValue = players.reduce((sum, p) => sum + p.cost, 0);

    return (
        <div className="app-container">
            <header className="main-header glass-panel">
                <h1>🏏 CRICKET TEAM SELECTOR 🏆</h1>
                <p>IPL-Style Auction — DP Knapsack Algorithm</p>
            </header>

            <main className="main-content">
                {!results && (
                    <div className="setup-view fade-in">
                        <section className="budget-section glass-panel">
                            <h2>Auction Budget Setup</h2>
                            <p className="subtitle">Set your total budget (in Crores) to buy your playing XI.</p>
                            
                            <form onSubmit={handleRunAuction} className="budget-form">
                                <div className="input-group">
                                    <span className="currency-symbol">₹</span>
                                    <input 
                                        type="number" 
                                        value={budgetInput}
                                        onChange={(e) => setBudgetInput(e.target.value)}
                                        placeholder="e.g. 90"
                                        min="1"
                                        className="budget-input"
                                        required
                                    />
                                    <span className="currency-unit">Cr</span>
                                </div>
                                
                                <div className="pool-info">
                                    <p>Total Players Available: <span>{players.length}</span></p>
                                    <p>Total Pool Value: <span>₹{totalPoolValue} Cr</span></p>
                                </div>

                                <button type="submit" className="btn-primary" disabled={isLoading}>
                                    {isLoading ? <span className="loader"></span> : 'Run Auction Algorithm 🚀'}
                                </button>
                            </form>
                        </section>

                        <section className="pool-section mt-8">
                            <PlayerTable players={players} title="Available Player Pool" />
                        </section>
                    </div>
                )}

                {results && (
                    <div className="results-view">
                        <div className="actions-bar">
                            <button className="btn-secondary" onClick={() => setResults(null)}>
                                ⬅ New Auction
                            </button>
                        </div>
                        <AuctionDashboard 
                            budget={results.budget}
                            maxRating={results.totalRating}
                            selected={results.selected}
                            notSelected={results.notSelected}
                        />
                    </div>
                )}
            </main>
        </div>
    );
}

export default App;
