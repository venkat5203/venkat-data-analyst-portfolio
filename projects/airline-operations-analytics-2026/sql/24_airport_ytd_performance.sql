-- Airport YTD performance and same-airport comparison.
SELECT rank_2026, airport_code, on_time_arrival_pct_2026,
       on_time_arrival_pct_2025, change_pp_vs_2025
FROM airport_ytd_rank
ORDER BY rank_2026;

-- Strongest and weakest change versus the same airport's prior-year value.
SELECT airport_code, on_time_arrival_pct_2026,
       on_time_arrival_pct_2025, change_pp_vs_2025
FROM airport_ytd_rank
ORDER BY change_pp_vs_2025;
