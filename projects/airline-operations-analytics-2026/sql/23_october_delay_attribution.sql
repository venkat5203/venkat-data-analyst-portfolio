-- National delay attribution. Shares use attributed delay minutes.
SELECT category, delay_minutes, share_of_total_attributed_delay_minutes_pct
FROM delay_cause_october
ORDER BY delay_minutes DESC;
