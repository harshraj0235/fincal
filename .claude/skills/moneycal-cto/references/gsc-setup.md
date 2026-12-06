# Google Search Console setup

1. Open Google Cloud Console and create/select a dedicated project.
2. Enable the Search Console API.
3. Configure OAuth consent and an OAuth client appropriate for the deployment.
4. Add the Google account that owns or has access to the verified MoneyCal property.
5. Use the least-privilege read-only scope for analytics/inspection unless a specific write operation is required.
6. Authorize explicitly. Store refresh tokens in a secret manager, never in Git.
7. Set `GSC_PROPERTY` to the exact property identifier, such as `sc-domain:moneycal.in` or the exact URL-prefix property.
8. Run a read-only connectivity check: list properties and query a short date range.
9. Save daily snapshots and cache results. Search Analytics can omit lower-ranked rows and is quota-limited.
10. URL Inspection checks the indexed version and is separately quota-limited. Do not inspect every URL every two hours.
11. Revoke credentials in Google Account security settings if compromised.

Official docs:
- https://developers.google.com/webmaster-tools/v1/how-tos/authorizing
- https://developers.google.com/webmaster-tools/v1/searchanalytics/query
- https://developers.google.com/webmaster-tools/v1/urlInspection.index/inspect
- https://developers.google.com/webmaster-tools/limits
