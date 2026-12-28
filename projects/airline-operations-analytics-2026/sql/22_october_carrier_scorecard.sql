-- October 2026 marketed-carrier network scorecard.
SELECT carrier_network, on_time_arrival_pct, cancellation_rate_pct,
       late_arriving_aircraft_delay_pct, scheduled_operations
FROM carrier_october_atcr
ORDER BY on_time_arrival_pct DESC;
