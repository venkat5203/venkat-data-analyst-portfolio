-- National monthly punctuality trend, January–October 2026.
SELECT CAST(month AS DATE) AS month, on_time_arrival_pct
FROM national_monthly_atcr
ORDER BY month;
